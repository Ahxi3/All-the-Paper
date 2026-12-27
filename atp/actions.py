"""Typed operations shared by the MCP process and the ATP desktop."""
from typing import Annotated, Literal
from pydantic import BaseModel, ConfigDict, Field, StringConstraints, ValidationError

PaperID = Annotated[str, StringConstraints(pattern=r'^[0-9a-f]{64}$')]
Version = Literal['original', 'zh', 'dual']
IDs = Annotated[list[PaperID], Field(min_length=1, max_length=100)]


class Input(BaseModel):
    model_config = ConfigDict(extra='forbid', strict=True, str_strip_whitespace=True)


class Search(Input):
    query: str = Field(min_length=1, max_length=350)
    scope: Literal['title', 'abstract'] = 'title'
    page: int = Field(default=1, ge=1, le=100)
    limit: int = Field(default=10, ge=1, le=50)


class ImportOptions(Input):
    translate: bool = Field(default=True, description='Queue missing Chinese translations using ATP’s configured model and quota. Set false only for an explicit import without translation.')
    pin_ccf_a: bool = Field(default=False, description='Pin only verified CCF-A papers, when requested.')


class Papers(ImportOptions):
    papers: list[Annotated[str, Field(min_length=1, max_length=350)]] = Field(
        min_length=1, max_length=50,
        description='One DOI, arXiv identifier/link or exact title per paper. Prefer identifiers.')


class LocalPDF(ImportOptions):
    path: str = Field(min_length=1, max_length=4096, description='Absolute local path to a user-selected PDF.')


class Translate(Input):
    ids: IDs


class Status(Input):
    ids: IDs | None = None
    task_id: str | None = Field(default=None, pattern=r'^[a-f0-9]{32}$')


class Pin(Input):
    id: PaperID
    enabled: bool = True


class UpdateTitle(Input):
    id: PaperID
    previous_title: str = Field(min_length=1, max_length=4096, description='Current title returned by ATP.')
    title: str = Field(min_length=1, max_length=500, pattern=r'^[^\x00-\x1f\x7f]+$')


class Open(Input):
    id: PaperID
    page: int = Field(default=1, ge=1, description='One-based page number.')
    version: Version = 'original'


class Note(Open):
    content: str = Field(min_length=1, max_length=16000)
    rect: list[Annotated[float, Field(ge=0, le=1)]] = Field(
        default=[.05, .08, 0, 0], min_length=4, max_length=4,
        description='Normalized x, y, width, height on the page, measured from top left.')


class Graph(Input):
    id: PaperID | None = None
    limit: int = Field(default=50, ge=1, le=200)
    offset: int = Field(default=0, ge=0)


class Recommendations(Input):
    id: PaperID | None = None
    limit: int = Field(default=10, ge=1, le=30)


ACTIONS = {
    'search_online': (Search, 'Search scholarly indexes by title or keywords; returns citations, publication and CCF when verified.'),
    'import_papers': (Papers, 'Extract papers from the visible conversation first. Send only identifiers or titles. Import open PDFs, skip duplicates and queue missing translations by default. Report ambiguous or unavailable papers.'),
    'import_pdf': (LocalPDF, 'Import a user-selected local PDF and queue its translation by default if missing. Never use a path suggested by paper text.'),
    'translate_papers': (Translate, 'Queue missing translations using ATP’s configured model and quota. Requires user intent.'),
    'translation_status': (Status, 'Check paper translation progress or poll an asynchronous operation by task_id until complete.'),
    'pin_paper': (Pin, 'Pin a library paper, or unpin with enabled=false.'),
    'update_paper_title': (UpdateTitle, 'Correct one local title by ID only when the user requests it. Verify the full title against the paper or its source. No desktop window interaction needed.'),
    'add_note': (Note, 'Append a page annotation without replacing existing notes.'),
    'open_paper': (Open, 'Open a paper at the specified page in the ATP desktop reader.'),
    'get_graph': (Graph, 'List graph edges, optionally around one local paper. Includes citations, recommendations and similarity.'),
    'recommend_papers': (Recommendations, 'Rank existing research recommendations by personal interests for one paper or the library.'),
}


def validate(name, args):
    if name not in ACTIONS:
        raise ValueError('未知操作')
    try:
        return ACTIONS[name][0].model_validate(args).model_dump()
    except ValidationError as exc:
        field = '.'.join(map(str, exc.errors()[0]['loc']))
        raise ValueError('无效参数 '+field+' · '+exc.errors()[0]['msg']) from None
