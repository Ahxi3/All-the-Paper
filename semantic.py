import hashlib,httpx,os,threading
from pathlib import Path
ROOT=Path(__file__).resolve().parent
MODELDIR=ROOT/'models'/'minilm'
BASE='https://huggingface.co/onnx-community/paraphrase-multilingual-MiniLM-L12-v2-ONNX/resolve/d4c06bf0d7680171ac30042a1387e1fdb7a90021/'
FILES={'tokenizer.json':'cad551d5600a84242d0973327029452a1e3672ba6313c2a3c3d69c4310e12719','onnx/model_quantized.onnx':'0029fce9c82365d8a2bf20e03a476e84785a872d8d423c8bac0fd0f350df88dc'}
def fetch():
    MODELDIR.mkdir(exist_ok=True,parents=True)
    for rel,digest in FILES.items():
        dest=MODELDIR/Path(rel).name
        if dest.exists():
            with dest.open('rb') as f:
                if hashlib.file_digest(f,'sha256').hexdigest()==digest:continue
        tmp=dest.with_suffix('.tmp'+str(os.getpid()))
        try:
            with httpx.stream('GET',BASE+rel,follow_redirects=True,timeout=90) as r,tmp.open('wb') as out:
                if r.status_code!=200:raise RuntimeError(str(r.status_code))
                for b in r.iter_bytes(1024*512):out.write(b)
            with tmp.open('rb') as f:
                if hashlib.file_digest(f,'sha256').hexdigest()!=digest:raise ValueError('向量模型校验失败')
            tmp.replace(dest)
        finally:tmp.unlink(missing_ok=True)
if __name__=='__main__':fetch()

import numpy as np
import sqlite3
from functools import lru_cache
class Encoder:
    def __init__(self,home=None):
        import onnxruntime as ort
        from tokenizers import Tokenizer
        self.db=None
        self.guard=threading.Lock()
        if home:
            self.db=sqlite3.connect(home/'discovery-vectors.db',timeout=20,check_same_thread=False,isolation_level=None)
            self.db.execute("CREATE TABLE IF NOT EXISTS vectors(hash TEXT PRIMARY KEY,data BLOB,stamp INTEGER DEFAULT (unixepoch()))")
            self.db.execute("DELETE FROM vectors WHERE stamp<unixepoch()-7776000")
        fetch()
        self.tokenizer=Tokenizer.from_file(str(MODELDIR/'tokenizer.json'))
        self.tokenizer.enable_truncation(max_length=128)
        self.tokenizer.enable_padding(pad_id=1,pad_token='<pad>')
        options=ort.SessionOptions()
        options.intra_op_num_threads=3
        options.inter_op_num_threads=1
        self.net=ort.InferenceSession(str(MODELDIR/'model_quantized.onnx'),options,providers=['CPUExecutionProvider'])
    def document(self,text):
        # Persist only library / candidate features. User memory is owned by the store.
        if self.db is None:return self.one(text)
        k=hashlib.sha256((FILES['onnx/model_quantized.onnx']+text).encode()).hexdigest()
        with self.guard:
            row=self.db.execute('select data from vectors where hash=?',(k,)).fetchone()
            if row and len(row[0])==1536:return np.frombuffer(row[0],dtype='float32')
            v=self.one(text)
            self.db.execute("insert or replace into vectors(hash,data) values(?,?)",(k,v.tobytes()))
            return v
    @lru_cache(2048)
    def one(self,text):
        row=self.tokenizer.encode(text)
        ids=np.array([row.ids],dtype=np.int64)
        mask=np.array([row.attention_mask],dtype=np.int64)
        hidden=self.net.run(None,dict(input_ids=ids,attention_mask=mask,token_type_ids=np.zeros_like(ids)))[0]
        vec=(hidden[0]*mask[0,:,None]).sum(0)
        return (vec/max(np.linalg.norm(vec),1e-8)).astype('float32')
    def __call__(self,texts):
        return [self.one(t).tolist() for t in texts]
    def query(self,inputs):
        return [self.document(t).tolist() for t in inputs]

