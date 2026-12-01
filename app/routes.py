from flask import jsonify


food_menu = [
    {
        "id": 1,
        "name": "Pizza",
        "price": 250
    },
    {
        "id": 2,
        "name": "Burger",
        "price": 120
    },
    {
        "id": 3,
        "name": "Biryani",
        "price": 180
    },
    {
        "id": 4,
        "name": "Sandwich",
        "price": 100
    }
]


def register_routes(app):

    # Home API
    @app.route("/", methods=["GET"])
    def home():
        return jsonify({
            "message": "Welcome to Food Order API",
            "status": "success"
        })

    # Health Check API
    @app.route("/health", methods=["GET"])
    def health():
        return jsonify({
            "status": "healthy"
        })

    # Food Menu API
    @app.route("/menu", methods=["GET"])
    def menu():
        return jsonify({
            "menu": food_menu
        })