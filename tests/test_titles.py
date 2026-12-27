import unittest

import pymupdf as pdf

from atp.titles import paper_title


class TitleTests(unittest.TestCase):
    def setUp(self):
        self.doc = self.enterContext(pdf.open())
        self.page = self.doc.new_page(width=612, height=792)
        self.page.insert_text((32, 540), 'arXiv:2501.00001v1 [cs.AI]', rotate=90, fontsize=24)

    def test_wrapped_title_across_blocks_excludes_authors(self):
        for y, text in [(105, 'Representation Finetuning'), (125, 'for Language Models')]:
            x = (612 - pdf.get_text_length(text, fontsize=17)) / 2
            self.page.insert_text((x, y), text, fontsize=17)
        self.page.insert_text((254, 145), 'First Author', fontsize=11)
        self.page.insert_text((278, 195), 'Abstract', fontsize=12)
        expected = 'Representation Finetuning for Language Models'
        self.assertEqual(paper_title(self.doc, 'paper'), expected)
        self.doc.set_metadata({'title': 'Representation Finetuning'})
        self.assertEqual(paper_title(self.doc, 'paper'), expected)

    def test_small_caps_and_separate_fragments_on_one_line(self):
        self.page.insert_text((108, 38), 'Published as a conference paper at ICLR', fontsize=10)
        self.page.insert_text((108, 94), 'H', fontsize=17)
        x = 108 + pdf.get_text_length('H', fontsize=17)
        self.page.insert_text((x, 94), 'OW', fontsize=14)
        self.page.insert_text((170, 94), 'DO LANGUAGE MODELS BIND', fontsize=17)
        self.page.insert_text((108, 114), 'ENTITIES IN CONTEXT?', fontsize=17)
        self.page.insert_text((108, 142), 'A. Researcher', fontsize=12)
        self.doc.set_metadata({'title': 'arXiv:2501.00001v1'})
        self.assertEqual(paper_title(self.doc, 'paper'), 'HOW DO LANGUAGE MODELS BIND ENTITIES IN CONTEXT?')

    def test_prefer_metadata_and_do_not_use_vertical_stamp(self):
        self.assertEqual(paper_title(self.doc, 'paper'), 'paper')
        self.page.insert_text((72, 90), 'Large logo', fontsize=30)
        self.doc.set_metadata({'title': 'A better\n title'})
        self.assertEqual(paper_title(self.doc, 'paper'), 'A better title')

    def test_left_aligned_three_lines_and_hyphen(self):
        self.doc.set_metadata({'title': 'untitled'})
        for y, line in [(90, 'An Evaluation of Multi-'), (110, 'Agent Systems'), (130, 'in Practice')]:
            self.page.insert_text((108, y), line, fontsize=17)
        self.page.insert_text((108, 185), 'Introduction', fontsize=16)
        self.assertEqual(paper_title(self.doc, 'paper'), 'An Evaluation of Multi-Agent Systems in Practice')
