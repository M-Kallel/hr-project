# HR Project

This repository contains a Human Resources (HR) management application with a **Laravel** backend and an **Angular** frontend.

---

## Project Structure

- `UserMangment/` — Laravel backend API  
- `myapp/` — Angular frontend application

---

## Features

- Employee management (CRUD)  
- Department and role assignments  
- Authentication and authorization  
- Responsive Angular UI  
- RESTful API powered by Laravel

---

## Getting Started

### Prerequisites

- PHP >= 7.4  
- Composer  
- Node.js and npm  
- Angular CLI  
- MySQL or any supported database  
- XAMPP or any web server for Laravel

### Setup Laravel Backend

1. Navigate to the backend folder:

    ```bash
    cd UserMangment
    ```

2. Install dependencies:

    ```bash
    composer install
    ```

3. Copy `.env.example` to `.env` and configure your database settings.

    ```bash
    cp .env.example .env
    ```

4. Generate app key:

    ```bash
    php artisan key:generate
    ```

5. Run migrations:

    ```bash
    php artisan migrate
    ```

6. Start Laravel server:

    ```bash
    php artisan serve
    ```

---

### Setup Angular Frontend

1. Navigate to frontend folder:

    ```bash
    cd ../myapp
    ```

2. Install dependencies:

    ```bash
    npm install
    ```

3. Start Angular development server:

    ```bash
    ng serve
    ```

4. Open browser at `http://localhost:4200`

---

## Usage

- Use the Angular frontend to interact with the Laravel API backend.  
- The backend API endpoints follow REST standards.  
- Authentication is handled via Laravel Sanctum (or your chosen method).

---

## Contributing

Feel free to open issues or submit pull requests.  
Make sure to follow coding standards and test your changes.

---

## Contact

For any questions, contact mootez at [moatez.kallel01@gmail.com].



