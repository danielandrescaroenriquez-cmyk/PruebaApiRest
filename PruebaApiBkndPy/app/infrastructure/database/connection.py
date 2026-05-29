from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

DATABASE_URL = (
    "oracle+oracledb://system:admin123@localhost:1521/?service_name=XEPDB1"
)

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(bind=engine)