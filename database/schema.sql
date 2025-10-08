-- Active: 1759320660083@@localhost@5432@mydb@public
CREATE TYPE phone_color AS ENUM ('black', 'white', 'blue', 'gray', 'gold');

CREATE TYPE order_status AS ENUM ('pending', 'shipped', 'delivered', 'cancelled');


CREATE TABLE brands (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);


CREATE TABLE models (
    id SERIAL PRIMARY KEY,
    brand_id INT NOT NULL REFERENCES brands(id),
    name VARCHAR(100) NOT NULL
);



CREATE TABLE phones (
    id SERIAL PRIMARY KEY,
    brand_id INT NOT NULL REFERENCES brands(id),
    model_id INT NOT NULL REFERENCES models(id),
    name VARCHAR(100) NOT NULL,
    price NUMERIC(12,2) NOT NULL CHECK (price > 0),
    color phone_color NOT NULL,
    display DECIMAL(3,1),
    ram VARCHAR(10),
    memory VARCHAR(10)
);

CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(13) NOT NULL UNIQUE CHECK (phone_number ~ '^\+998[0-9]{9}$')
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL REFERENCES customers(id),
    order_date DATE NOT NULL DEFAULT CURRENT_DATE,
    order_status order_status DEFAULT 'pending',
    total_price NUMERIC(12,2) DEFAULT 0 CHECK (total_price >= 0)
);


CREATE TABLE order_details (
    id SERIAL PRIMARY KEY,
    order_id INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    phone_id INT NOT NULL REFERENCES phones(id),
    quantity INT NOT NULL CHECK (quantity > 0)
);

