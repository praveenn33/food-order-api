from flask import jsonify, render_template

food_menu = [
    {
        "id": 1,
        "name": "Pizza",
        "price": 250,
        "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        "id": 2,
        "name": "Burger",
        "price": 120,
        "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        "id": 3,
        "name": "Biryani",
        "price": 180,
        "image": "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        "id": 4,
        "name": "Sandwich",
        "price": 100,
        "image": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    }
]


def register_routes(app):

    # Home Page
    @app.route("/")
    def home():
        return render_template("home.html")

    # Menu Page
    @app.route("/menu")
    def menu_page():
        return render_template("menu.html", menu=food_menu)

    # Cart Page
    @app.route("/cart")
    def cart_page():
        return render_template("cart.html")

    # Health Dashboard
    @app.route("/health")
    def health_page():
        return render_template("health.html")

    # Health API
    @app.route("/api/health")
    def health_api():
        return jsonify({"status": "healthy"})

    # Menu API
    @app.route("/api/menu")
    def menu_api():
        return jsonify({"menu": food_menu})
    
    # Checkout Page
    @app.route("/checkout")
    def checkout_page():
        return render_template("checkout.html")
    # Order Confirmation Page
    @app.route("/order-confirmation")
    def order_confirmation():
        return render_template("order_confirmation.html")