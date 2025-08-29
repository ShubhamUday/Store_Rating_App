creation of admin -> signup as user then change it's role directly from DB (admin).

## Backend

npm init -y
npm install express pg bcryptjs jsonwebtoken dotenv cors
npm install --save-dev nodemon

## Frontend
# React + Vite

npm create vite@latest store-rating-frontend -- --template react
cd store-rating-frontend

npm install
npm run dev

npm install axios react-router-dom
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material

## Schema
Ratings:
id
user_id
store_id
rating
created_at


Stores:
id
name
email
address
owner_id
created_at

Users:
id
name
email
password
address
role
created_at

# Functionalities System Administrator : ( Admin )
● Can Add new stores, normal users, and admin users. 
● Has access to a dashboard displaying: 
    ○ Total number of users 
    ○ Total number of stores 
    ○ Total number of submitted ratings
● Can Add new Users with the following details: 
    ○ Name ○ Email ○ Password ○ Address 
● Can View a list of Stores with the following details: 
    ○ Name, Email, Address, Rating 
● Can View a list of Normal and Admin Users with:
    ○ Name, Email, Address, Role 
● Can Apply filters on all listings based on 
    ○ Name, Email, Address, and Role. 
● Can View details of all Users, including 
    ○ Name, Email, Address, and Role. 
● Can log out from the system. 


# Normal User :  
● Can sign up and log in to the platform. 
● Signup form fields: 
    ○ Name ○ Email ○ Address ○ Password 
● Can Update their password after logging in. 
● Can View a list of all registered Stores. 
● Can Search for Stores by Name and Address. 
● Store listings should display: 
    ○ Store Name 
    ○ Address 
    ○ Overall Rating 
    ○ User's Submitted Rating 
    ○ Option to submit a rating 
    ○ Option to modify their submitted rating 
● Can submit ratings (between 1 to 5) for individual stores. 
● Can log out from the system. 


# Store Owner : 
● Can log in to the platform. 
● Can update their password after logging in. 
● Dashboard functionalities: 
    ○ View a list of users who have submitted ratings for their store. 
    ○ See the average rating of their store. 
● Can log out from the system. 
