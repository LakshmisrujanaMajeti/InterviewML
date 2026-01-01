from backend.nlp import analyze
try:
    result = analyze("I has a error.")
    print("NLP Analysis Successful:")
    print(result)
except Exception as e:
    print("NLP Analysis Failed:")
    print(e)
