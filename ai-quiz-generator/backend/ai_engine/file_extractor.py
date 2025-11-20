"""
file_extractor.py
Extract text from PDF, DOCX, PPTX, TXT files.
"""
import io
import os


def extract_text_from_pdf(file_stream):
    try:
        from PyPDF2 import PdfReader
    except Exception:
        # PyPDF2 may be installed as pypdf in some environments
        from PyPDF2 import PdfReader

    reader = PdfReader(file_stream)
    text = []
    for page in reader.pages:
        try:
            p = page.extract_text() or ""
        except Exception:
            p = ""
        text.append(p)
    return "\n".join(text)


def extract_text_from_docx(file_path_or_stream):
    from docx import Document

    if hasattr(file_path_or_stream, 'read'):
        # python-docx accepts file paths; write to temp
        import tempfile
        tmp = tempfile.NamedTemporaryFile(delete=False, suffix='.docx')
        tmp.write(file_path_or_stream.read())
        tmp.close()
        doc = Document(tmp.name)
        os.unlink(tmp.name)
    else:
        doc = Document(file_path_or_stream)
    paragraphs = [p.text for p in doc.paragraphs]
    return "\n".join(paragraphs)


def extract_text_from_pptx(file_path_or_stream):
    from pptx import Presentation
    import tempfile
    if hasattr(file_path_or_stream, 'read'):
        tmp = tempfile.NamedTemporaryFile(delete=False, suffix='.pptx')
        tmp.write(file_path_or_stream.read())
        tmp.close()
        prs = Presentation(tmp.name)
        os.unlink(tmp.name)
    else:
        prs = Presentation(file_path_or_stream)
    texts = []
    for slide in prs.slides:
        for shape in slide.shapes:
            if hasattr(shape, "text"):
                texts.append(shape.text)
    return "\n".join(texts)


def extract_text_from_txt(file_stream):
    if hasattr(file_stream, 'read'):
        return file_stream.read().decode('utf-8', errors='ignore')
    else:
        with open(file_stream, 'r', encoding='utf-8', errors='ignore') as f:
            return f.read()


def extract_text(file_storage):
    """Accepts Flask's file storage or filepath and returns extracted text."""
    filename = getattr(file_storage, 'filename', None)
    if not filename and isinstance(file_storage, str):
        filename = file_storage
    lower = filename.lower() if filename else ''
    if lower.endswith('.pdf'):
        return extract_text_from_pdf(file_storage.stream if hasattr(file_storage, 'stream') else file_storage)
    elif lower.endswith('.docx'):
        return extract_text_from_docx(file_storage.stream if hasattr(file_storage, 'stream') else file_storage)
    elif lower.endswith('.pptx'):
        return extract_text_from_pptx(file_storage.stream if hasattr(file_storage, 'stream') else file_storage)
    elif lower.endswith('.txt'):
        return extract_text_from_txt(file_storage.stream if hasattr(file_storage, 'stream') else file_storage)
    else:
        # try to read as text
        try:
            return (file_storage.stream.read().decode('utf-8'))
        except Exception:
            return ''
