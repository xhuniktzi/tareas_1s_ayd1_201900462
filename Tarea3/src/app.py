from flask import Flask

app = Flask(__name__)


@app.route("/")
def data():
    return {
        "nombre": "Xhunik Miguel",
        "carnet": "201900462",
        "curso": "AyD 1",
    }


if __name__ == "__main__":
    app.run(host='0.0.0.0', port=8000)
