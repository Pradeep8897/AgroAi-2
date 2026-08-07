"""
Seed script: populates the database with sample data for all screens.
Run from the project root:
    .venv\Scripts\python.exe backend\seed.py
"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))

from app import create_app
from database import db
from models.user import User
from models.category import Category
from models.product import Product
from models.government_scheme import GovernmentScheme
from models.price_tracker import PriceTracker
from models.prediction_history import PredictionHistory
from models.device import Device
from models.notification import Notification
from models.crop_recommendation import CropRecommendation

app = create_app()

with app.app_context():
    db.create_all()
    try:
        with db.engine.connect() as conn:
            conn.execute(db.text("""
                ALTER TABLE users ADD COLUMN IF NOT EXISTS state VARCHAR(128) DEFAULT 'Telangana';
                ALTER TABLE users ADD COLUMN IF NOT EXISTS district VARCHAR(128) DEFAULT 'Hyderabad';
                ALTER TABLE users ADD COLUMN IF NOT EXISTS village VARCHAR(128) DEFAULT 'Rajendranagar';
                ALTER TABLE users ADD COLUMN IF NOT EXISTS farmer_type VARCHAR(64) DEFAULT 'Small Farmer';
                ALTER TABLE users ADD COLUMN IF NOT EXISTS land_area VARCHAR(64) DEFAULT '2.5 Acres';
                ALTER TABLE users ADD COLUMN IF NOT EXISTS crop_type VARCHAR(128) DEFAULT 'Rice & Tomato';
                ALTER TABLE users ADD COLUMN IF NOT EXISTS irrigation_type VARCHAR(128) DEFAULT 'Drip Irrigation';
                ALTER TABLE users ADD COLUMN IF NOT EXISTS farmer_id VARCHAR(64) DEFAULT 'FARM-2026-089';
                ALTER TABLE users ADD COLUMN IF NOT EXISTS aadhaar VARCHAR(32) DEFAULT '987654321098';
                ALTER TABLE users ADD COLUMN IF NOT EXISTS soil_type VARCHAR(64) DEFAULT 'Red Clay Loam';
                ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_photo VARCHAR(255) DEFAULT '';

                ALTER TABLE government_schemes ADD COLUMN IF NOT EXISTS eligibility TEXT;
                ALTER TABLE government_schemes ADD COLUMN IF NOT EXISTS benefits TEXT;
                ALTER TABLE government_schemes ADD COLUMN IF NOT EXISTS documents_required TEXT;
                ALTER TABLE government_schemes ADD COLUMN IF NOT EXISTS application_link VARCHAR(512);
                ALTER TABLE government_schemes ADD COLUMN IF NOT EXISTS category VARCHAR(128) DEFAULT 'General Agriculture';
                ALTER TABLE government_schemes ADD COLUMN IF NOT EXISTS last_updated VARCHAR(64) DEFAULT '2026-08-01';
            """))
            conn.commit()

    except Exception as e:
        print("Column migration notice:", e)


    print("Tables verified/created.\n")

    # ── Categories ────────────────────────────────────────────────
    cat_names = [
        ("Seeds",        "Crop seeds and planting material"),
        ("Fertilizers",  "Chemical and organic fertilizers"),
        ("Pesticides",   "Crop protection chemicals"),
        ("Tools",        "Farm hand tools and equipment"),
        ("Irrigation",   "Drip, sprinkler and pipe fittings"),
        ("Harvest Bags", "Storage and transport sacks"),
    ]
    cat_map = {}
    for name, desc in cat_names:
        existing = Category.query.filter_by(name=name).first()
        if not existing:
            c = Category(name=name, description=desc)
            db.session.add(c)
            db.session.flush()
            cat_map[name] = c.id
            print(f"  + Category: {name}")
        else:
            cat_map[name] = existing.id
            print(f"  [OK] Category: {name}")
    db.session.commit()

    # ── Products ──────────────────────────────────────────────────
    products_data = [
        ("Hybrid Tomato Seeds",  "High-yield hybrid seeds, 50 g pack",          "Seeds",        "seed",       120.0,  200, "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80"),
        ("Basmati Rice Seeds",   "Premium long-grain basmati seeds",             "Seeds",        "seed",       340.0,  150, "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80"),
        ("Wheat Seeds (1 kg)",   "HD-2967 wheat variety, certified",             "Seeds",        "seed",        85.0,  300, "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"),
        ("DAP Fertilizer 50 kg", "Diammonium phosphate, 50 kg bag",              "Fertilizers",  "fertilizer",1450.0,   80, "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=80"),
        ("Urea 45 kg",           "Prilled urea, top-dress application",          "Fertilizers",  "fertilizer",1150.0,  100, "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=600&q=80"),
        ("Neem Cake 10 kg",      "Organic neem oil cake, bio-fertilizer",        "Fertilizers",  "fertilizer", 390.0,  120, "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=600&q=80"),
        ("Chlorpyrifos 500 ml",  "Broad-spectrum insecticide",                   "Pesticides",   "pesticide",  220.0,   60, "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80"),
        ("Mancozeb 250 g",       "Contact fungicide, wettable powder",           "Pesticides",   "pesticide",  145.0,   90, "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=600&q=80"),
        ("Khurpi (Hand Hoe)",    "Carbon steel hand hoe with wooden handle",     "Tools",        "tool",        55.0,  250, "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80"),
        ("Sickle",               "Stainless steel harvest sickle",               "Tools",        "tool",        75.0,  200, "https://images.unsplash.com/photo-1617575521317-8687a41982b6?auto=format&fit=crop&w=600&q=80"),
        ("Drip Kit 1 acre",      "Complete drip irrigation kit for 1 acre",      "Irrigation",   "equipment", 3800.0,   30, "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=600&q=80"),
        ("PP Woven Bag 50 kg",   "Polypropylene storage bag, 50 kg capacity",    "Harvest Bags", "other",       12.0, 1000, "https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=600&q=80"),
    ]
    for title, desc, cat, ptype, price, inv, img_url in products_data:
        existing = Product.query.filter_by(title=title).first()
        if not existing:
            p = Product(
                title=title, description=desc,
                category_id=cat_map[cat], product_type=ptype,
                price=price, inventory=inv, image_url=img_url
            )
            db.session.add(p)
            print(f"  + Product: {title}")
        else:
            existing.image_url = img_url
            print(f"  [OK] Updated Image URL for Product: {title}")
    db.session.commit()

    # ── Government Schemes ────────────────────────────────────────
    schemes_data = [
        ("PM-KISAN",
         "Direct income support of Rs. 6,000/year to eligible farmers in 3 equal installments.",
         "https://pmkisan.gov.in"),
        ("PM Fasal Bima Yojana",
         "Crop insurance scheme providing financial support to farmers suffering crop loss/damage.",
         "https://pmfby.gov.in"),
        ("Soil Health Card Scheme",
         "Free soil testing and soil health card issued to every farm holding.",
         "https://soilhealth.dac.gov.in"),
        ("eNAM",
         "National Agriculture Market -- online trading portal for agricultural commodities.",
         "https://enam.gov.in"),
        ("Kisan Credit Card",
         "Affordable short-term credit for crop production and allied agricultural activities.",
         "https://www.nabard.org"),
    ]
    for title, desc, link in schemes_data:
        if not GovernmentScheme.query.filter_by(title=title).first():
            db.session.add(GovernmentScheme(title=title, description=desc, link=link))
            print(f"  + Scheme: {title}")
        else:
            print(f"  [OK] Scheme: {title}")
    db.session.commit()

    # ── Market Prices ─────────────────────────────────────────────
    prices_data = [
        ("Tomato",   42.5, "Azadpur Mandi, Delhi"),
        ("Potato",   18.0, "Vashi APMC, Mumbai"),
        ("Onion",    35.0, "Lasalgaon Mandi, Nashik"),
        ("Rice",     38.0, "Karnal Grain Market"),
        ("Wheat",    24.0, "Indore Mandi"),
        ("Soybean",  52.0, "Ujjain APMC"),
        ("Corn",     21.0, "Davangere Mandi"),
        ("Cotton",   70.0, "Kurnool Cotton Market"),
    ]
    for crop, price, market in prices_data:
        if not PriceTracker.query.filter_by(crop_name=crop, market=market).first():
            db.session.add(PriceTracker(crop_name=crop, price=price, market=market))
            print(f"  + Price: {crop} Rs.{price}/kg -- {market}")
        else:
            print(f"  [OK] Price: {crop}")
    db.session.commit()

    # ── Seed default API user for GitHub Action tests ───────────────
    farmer = User.query.filter_by(email="pradeep@example.com").first()
    if not farmer:
        farmer = User(
            name='Pradeep Kumar',
            email='pradeep@example.com',
            phone='6305302731',
            password='password123',
            role='admin'
        )
        db.session.add(farmer)
        db.session.commit()
        print("  + Created default API user: pradeep@example.com")
    else:
        if farmer.role != 'admin':
            farmer.role = 'admin'
            db.session.commit()
            print(f"  [OK] Promoted {farmer.email} to admin")
        else:
            print(f"  [OK] Default API user exists: {farmer.email}")

    # ── Prediction History & Devices for farmer ───────────────────
    if farmer:
        print(f"  [OK] Using seeded farmer user: {farmer.email}")
        # Predictions
        preds_data = [
            ("leaf_tomato_01.jpg", "Tomato Late Blight",  0.91,
             "Apply mancozeb/chlorothalonil. Remove infected leaves and avoid overhead irrigation."),
            ("leaf_wheat_02.jpg",  "Wheat Rust (Yellow)", 0.85,
             "Apply propiconazole fungicide at first sign of pustules. Harvest promptly when mature."),
            ("leaf_rice_03.jpg",   "Rice Blast",          0.88,
             "Apply tricyclazole or isoprothiolane fungicide. Avoid excess nitrogen application."),
            ("leaf_corn_04.jpg",   "Healthy Leaf",        0.97,
             "No treatment needed. Maintain current irrigation and fertilization schedule."),
        ]
        if PredictionHistory.query.filter_by(user_id=farmer.id).count() == 0:
            for img, disease, conf, treatment in preds_data:
                db.session.add(PredictionHistory(
                    user_id=farmer.id, image=img,
                    disease=disease, confidence=conf, treatment=treatment
                ))
                print(f"  + Prediction: {disease}")
            db.session.commit()
        else:
            print(f"  [OK] Predictions already seeded.")

        # Devices
        devices_data = [
            ("Soil Moisture Sensor -- Field A", "Zone 1, North Field", "online"),
            ("Weather Station -- Roof",          "Roof, Main Building", "online"),
            ("Irrigation Controller -- Zone 1",  "Zone 1 Valve Box",   "offline"),
        ]
        if Device.query.filter_by(owner_id=farmer.id).count() == 0:
            for dname, loc, status in devices_data:
                db.session.add(Device(owner_id=farmer.id, name=dname, location=loc, status=status))
                print(f"  + Device: {dname}")
            db.session.commit()
        else:
            print(f"  [OK] Devices already seeded.")
    else:
        print("  [WARN] Farmer user not found -- skipping predictions & devices.")

    print("\n[OK] Seed complete!")
