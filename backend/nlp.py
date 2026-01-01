import language_tool_python
import spacy

try:
    # Try local first (requires Java)
    tool = language_tool_python.LanguageTool('en-US')
except Exception:
    # Fallback to public API
    print("Java not found, using remote LanguageTool server.")
    tool = language_tool_python.LanguageTool('en-US', remote_server='https://api.languagetool.org')
nlp = spacy.load("en_core_web_sm")

strong_words = ["can","will","built","developed","experience","confident","skilled"]

def grammar_score(text):
    errors = len(tool.check(text))
    words = len(text.split())
    if words == 0:
        return 0
    return max(0, 10 - (errors/words)*10)

def clarity_score(text):
    doc = nlp(text)
    sentences = len(list(doc.sents))
    words = len(text.split())
    avg = words / max(1, sentences)
    return min(10, avg)

def confidence_score(text):
    count = sum(1 for w in text.lower().split() if w in strong_words)
    return min(10, count * 2)

def analyze(text):
    g = grammar_score(text)
    c = clarity_score(text)
    f = confidence_score(text)

    communication = (g + c + f) / 3

    return {
        "grammar": round(g,2),
        "clarity": round(c,2),
        "confidence": round(f,2),
        "communication": round(communication,2)
    }
