---
layout: page
title: Datu-Baseak
---


# Database Documentation — UDG_Platform

We will be using our previous database for this new project.




---

## E/R Diagram

This is our previous E/R diagram.

---
![Er diagram](../imgdoc/DB/Er_diagram.png)


## 3NF Normalized Relational Model

| Table / Entity | Primary Key (PK) | Foreign Keys (FK) | Attributes |
| :--- | :--- | :--- | :--- |
| **Plan** | IDplanSS | — | name, price, description |
| **Subscription** | IDsubscription | IDplan | paying method, renew type, duration, date start |
| **Users** | IDuser | IDsubscription, IDrole | Name, password, date of birth, date of creation, email |
| **Role** | IDrole | — | Name |
| **Content** | IDcontent | — | title, minimun age, duration, sumary |
| **Film** | IDcontent | IDcontent | — |
| **Documentary** | IDcontent | IDcontent | — |
| **Episodes** | IDcontent | IDcontent, IDseason | — |
| **Serie / season** | IDseason | — | title |
| **Content + role** | IDrole, IDcontent | IDrole, IDcontent | — |
| **Content + users** | IDusers, IDcontent, time stamp, stop mark, feedback | IDusers, IDcontent | — |
| **Content + Genre** | IDGenre, IDcontent | IDGenre, IDcontent | — |
| **Genre** | IDgenre | IDgenre(Group) | name |

And this is our previous Access database: [Google Drive Link](https://drive.google.com/file/d/1aKd9oj-p5mWh4nuOMT4a-Abts5O2C_e6/view?usp=drive_link)

---

## MariaDB Implementation (CREATE TABLE)

For now on, we started implementing our database into MariaDB. To achieve this we created all the tables with the command CREATE TABLE.

Here is an example of the command used to create the tables:


CREATE TABLE Plan ( <br>
    IDplan int AUTO_INCREMENT PRIMARY KEY, <br>
    name UNIQUE varchar(50), <br>
    price decimal(10,2), <br>
    description text <br>
);

This is an example of the command used to create the tables. First with the command "CREATE TABLE” we created the table  To put the primary key we used the command PRIMARY KEY in the end of every attribute that we wanted to to be the primary key. That attribute is created as an auto increment because, in that way, the database will automatically update every time you insert something new. The int is used to prevent putting decimals (it is normally used on primary keys).  The unique is used to make a name (in this case) unique which means that it can't be repeated. The varchar is used in this case to limit the capacity of characters used on that field. The decimal is designed for currency in our case for price. Finally the command text is used for large text builds for strings and full paragraphs.  We used the same structure to create every table


CREATE TABLE Role ( <br>
    IDrole int AUTO_INCREMENT PRIMARY KEY, <br>
    name UNIQUE varchar(50) <br>
); <br>

CREATE TABLE Content ( <br>
    IDcontent int AUTO_INCREMENT PRIMARY KEY, <br>
    title varchar(80), <br>
    minimum_age int, <br>
    duration int, <br>
    summary text <br>
); 

CREATE TABLE Serie_Season ( <br>
    IDseason int AUTO_INCREMENT PRIMARY KEY, <br>
    title varchar(80) <br>
); 

CREATE TABLE Genre ( <br>
    IDgenre int AUTO_INCREMENT PRIMARY KEY, <br>
    IDgenre_group int,<br>
    name UNIQUE varchar(50)<br>
); <br>

CREATE TABLE Subscription ( <br>
    IDsubscription int AUTO_INCREMENT PRIMARY KEY, <br>
    IDplan int, <br>
    paying_method varchar(50),<br>
    renew_type varchar(50), <br>
    duration int, <br>
    date_start date <br>
); 

CREATE TABLE Users ( <br>
    IDuser int AUTO_INCREMENT PRIMARY KEY, <br>
    IDsubscription int, <br>
    IDrole int, <br>
    name UNIQUE varchar(30),<br>
    password varchar(50),<br>
    date_of_birth date, <br>
    date_of_creation date, <br>
    email varchar(100) <br>
); <br>

CREATE TABLE Film ( <br>
    IDcontent int PRIMARY KEY <br>
); <br>

CREATE TABLE Documentary ( <br>
    IDcontent int PRIMARY KEY<br>
); <br>

CREATE TABLE Episodes ( <br>
    IDcontent int PRIMARY KEY, <br>
    IDseason int <br>
); <br>

CREATE TABLE Content_Role ( <br>
    IDrole int, <br>
    IDcontent int, <br>
    PRIMARY KEY (IDrole, IDcontent) <br>
); <br>

CREATE TABLE Content_Users ( <br>
    IDuser int, <br>
    IDcontent int, <br>
    time_stamp varchar(50),<br>
    stop_mark int,<br>
    feedback varchar(255), <br>
    PRIMARY KEY (IDuser, IDcontent, time_stamp) <br>
); <br>

CREATE TABLE Content_Genre ( <br>
    IDgenre int, <br>
    IDcontent int, <br>
    PRIMARY KEY (IDgenre, IDcontent) <br>
);<br>


---

## Foreign Keys

Now, we will add the foreign keys to the SQL code:


-- 1. Subscription -> Plan <br>
ALTER TABLE Subscription<br>
ADD FOREIGN KEY (IDplan) REFERENCES Plan(IDplan);<br>

-- 2. Users -> Subscription & Role
ALTER TABLE Users<br>
ADD FOREIGN KEY (IDsubscription) REFERENCES Subscription(IDsubscription),<br>
ADD FOREIGN KEY (IDrole) REFERENCES Role(IDrole);<br>

-- 3. ISA Subtypes -> Content
ALTER TABLE film<br>
ADD CONSTRAINT fk_film_content FOREIGN KEY (IDcontent) REFERENCES content(IDcontent) ON DELETE CASCADE ON UPDATE CASCADE; <br>

ALTER TABLE documentary <br>
ADD CONSTRAINT fk_doc_content FOREIGN KEY (IDcontent) REFERENCES content(IDcontent) ON DELETE CASCADE ON UPDATE CASCADE; <br>

ALTER TABLE episodes 
ADD CONSTRAINT fk_ep_content FOREIGN KEY (IDcontent) REFERENCES content(IDcontent) ON DELETE CASCADE ON UPDATE CASCADE, <br>
ADD CONSTRAINT fk_ep_season FOREIGN KEY (IDseason) REFERENCES serie_season(IDseason) ON DELETE CASCADE ON UPDATE CASCADE; <br>

-- 4. Junction Tables (N:M)
ALTER TABLE Content_Role<br>
ADD FOREIGN KEY (IDrole) REFERENCES Role(IDrole),<br>
ADD FOREIGN KEY (IDcontent) REFERENCES Content(IDcontent);<br>

ALTER TABLE Content_Users<br>
ADD FOREIGN KEY (IDuser) REFERENCES Users(IDuser),<br>
ADD FOREIGN KEY (IDcontent) REFERENCES Content(IDcontent);<br>

ALTER TABLE Content_Genre<br>
ADD FOREIGN KEY (IDgenre) REFERENCES Genre(IDgenre),<br>
ADD FOREIGN KEY (IDcontent) REFERENCES Content(IDcontent);<br>

-- 5. Genre Recursive Relationship (Subgenres)
ALTER TABLE Genre<br>
ADD FOREIGN KEY (IDgenre_group) REFERENCES Genre(IDgenre);<br>

## This is the design of our database on phpmyadmin:
---
![](../imgdoc/DB/php.png)


## Populating the Database (AI Prompt)

To put information into the database we sent our database structure to an AI and asked for a useful prompt so we could add realistic and consistent data. This is what we got:

> I want you to populate my existing database, **UDG_Platform**, with realistic and consistent sample data.
> The database represents a streaming platform similar to Netflix. Your task is to generate realistic information for every table, following the existing database structure and relationships.
>
> ### 1. Important instructions
> - Use the exact table names and column names from my SQL code.
> - Respect all existing Primary Keys and Foreign Keys.
> - Generate realistic data, not random or meaningless values.
> - Make sure all IDs match correctly across related tables.
> - Respect the relationships between users, subscriptions, plans, content, genres, roles, and episodes.
> - Generate SQL INSERT INTO statements that I can execute directly in MySQL.
> - Insert data in the correct order to avoid Foreign Key errors.
> - Do not modify my existing database structure or create additional tables.
> - Do not add new columns or change existing data types.
>
> ### 2. Available subscription plans
> These are the **ONLY FOUR PLANS** available on our platform. Do not invent additional plans or modify their prices or characteristics.
>
> | Plan name | Monthly price | Description |
> | :--- | :--- | :--- |
> | Individual_Basic | 10€ | Personal plan to watch the content. Ads are included. |
> | Individual_Premium | 15€ | Personal plan to watch the content. Ads are not included. |
> | Familiar_Basic | 35€ | Family plan to watch the content. Maximum 5 users. Ads are included. |
> | Familiar_Premium | 50€ | Family plan to watch the content. Maximum 5 users. Ads are not included. |
>
> Additional subscription rules:
> - Individual plans must have exactly one user.
> - Family plans can have between 1 and 5 users.
> - Subscription duration must be between 1 and 12 months.
> - Payment methods can only be: Credit Card, Debit Card, Electronic Wallets, or Cryptocurrencies.
> - Renewal types can only be Automatic or Manual.
>
> ### 3. Database entities and relationships
> - **Plan:** Store the four available plans described above.
> - **Role:** There are only two possible roles: Adults and Kids.
> - **Users:** Generate realistic fictional users with names, passwords, dates of birth, account creation dates, and email addresses. Assign each user a subscription and a role consistent with their age.
> - **Subscription:** Generate subscriptions with realistic payment methods, renewal types, durations, start dates, and associated plans.
> - **Content:** Populate the platform with realistic films, documentaries, and episodes (minimum_age: -18 or +18; duration: integer in seconds, max 24 hours).
> - **Serie_Season:** Create realistic series and seasons. Each episode must belong to one series/season.
> - **Film, Documentary and Episodes:** Subtypes of Content. Every record must reference an existing Content ID and belong to only one subtype.
> - **Genre:** Create realistic genres and subgenres using the recursive relationship through IDgenre_group. Main genres should have a NULL parent ID.
> - **Content_Role:** +18 content: Adults only. -18 content: Both Adults and Kids.
> - **Content_Users:** Generate realistic viewing history with timestamps, stop marks and feedback. Users should only watch content they are allowed to access.
> - **Content_Genre:** Assign one or more appropriate genres to each content item.
>
> ### 4. Amount of data
> - 4 subscription plans
> - 2 roles (Adults and Kids)
> - 50 users minimum
> - At least 15 subscriptions
> - 50 content items minimum
> - 5–8 series/seasons
> - A realistic mixture of films, documentaries and episodes
> - 10–15 main genres and at least 10 subgenres
> - At least 50 viewing history records
> - A realistic number of content-genre and content-role relationships
>
> ### 5. Data consistency
> - Every user must have a valid subscription and role.
> - Every subscription must reference an existing plan.
> - Family subscriptions must not exceed 5 users.
> - Individual subscriptions must not have multiple users.
> - Every episode must reference an existing series/season.
> - Every Film, Documentary and Episode must reference an existing Content record.
> - Adult content must not be accessible to Kids.
> - Viewing history must be consistent with user permissions.
> - Use realistic Spanish and international names, titles, descriptions and email addresses.
>
> ### 6. Output format
> - Provide the complete SQL code divided into sections, one for each table.
> - Use simple MySQL INSERT INTO statements.
> - Verify that all foreign key references and business rules are respected.


After that we asked the ai in the same conversation to generate 50 views per user but 
The generated SQL script was around 2,600 lines, so it is not included in this document.

---

## Database Restrictions

Now we add restrictions to the database:


USE UDG_Platform;

-- UNIQUE constraints
ALTER TABLE Plan ADD CONSTRAINT uq_plan_name UNIQUE (name);<br>
ALTER TABLE Role ADD CONSTRAINT uq_role_name UNIQUE (name);<br>
ALTER TABLE Users ADD CONSTRAINT uq_users_name UNIQUE (name);<br>
ALTER TABLE Users ADD CONSTRAINT uq_users_email UNIQUE (email);<br>

-- NOT NULL & DEFAULT constraints
ALTER TABLE Plan MODIFY name varchar(50) NOT NULL;<br>
ALTER TABLE Plan MODIFY price decimal(10,2) NOT NULL;<br>

ALTER TABLE Role MODIFY name varchar(50) NOT NULL;<br>

ALTER TABLE Subscription MODIFY IDplan int NOT NULL;<br>
ALTER TABLE Subscription MODIFY paying_method varchar(50) NOT NULL;<br>
ALTER TABLE Subscription MODIFY renew_type varchar(50) NOT NULL DEFAULT 'Automatic';<br>
ALTER TABLE Subscription MODIFY duration int NOT NULL;<br>
ALTER TABLE Subscription MODIFY date_start date NOT NULL;<br>

ALTER TABLE Users MODIFY IDsubscription int NOT NULL;<br>
ALTER TABLE Users MODIFY IDrole int NOT NULL;<br>
ALTER TABLE Users MODIFY name varchar(30) NOT NULL;<br>
ALTER TABLE Users MODIFY password varchar(50) NOT NULL;<br>
ALTER TABLE Users MODIFY date_of_birth date NOT NULL;<br>
ALTER TABLE Users MODIFY date_of_creation date NOT NULL;<br>
ALTER TABLE Users MODIFY email varchar(100) NOT NULL;<br>

ALTER TABLE Content MODIFY title varchar(80) NOT NULL;<br>
ALTER TABLE Content MODIFY minimum_age int NOT NULL;<br>
ALTER TABLE Content MODIFY duration int NOT NULL DEFAULT 0;<br>

ALTER TABLE Serie_Season MODIFY title varchar(80) NOT NULL;<br>

ALTER TABLE Genre MODIFY name varchar(50) NOT NULL;<br>

ALTER TABLE Episodes MODIFY IDseason int NOT NULL;<br>

ALTER TABLE Content_Users MODIFY stop_mark int NOT NULL DEFAULT 0;<br>
ALTER TABLE Content_Users MODIFY feedback varchar(255) NOT NULL DEFAULT 'No feedback';<br>

-- CHECK constraints
ALTER TABLE Plan ADD CONSTRAINT chk_plan_name <br>
    CHECK (name IN ('Individual_Basic', 'Individual_Premium', 'Familiar_Basic', 'Familiar_Premium'));<br>
ALTER TABLE Plan ADD CONSTRAINT chk_plan_price <br>
    CHECK (price > 0);<br>

ALTER TABLE Role ADD CONSTRAINT chk_role_name 
    CHECK (name IN ('Adults', 'Kids'));<br>

ALTER TABLE Subscription ADD CONSTRAINT chk_sub_payment 
    CHECK (paying_method IN ('Credit Card', 'Debit Card', 'Electronic Wallets', 'Cryptocurrencies'));<br>
ALTER TABLE Subscription ADD CONSTRAINT chk_sub_renew <br>
    CHECK (renew_type IN ('Automatic', 'Manual'));<br>
ALTER TABLE Subscription ADD CONSTRAINT chk_sub_duration <br>
    CHECK (duration >= 1 AND duration <= 12);<br>
ALTER TABLE Subscription ADD CONSTRAINT chk_sub_date_start <br>
    CHECK (date_start >= '2026-02-02');<br>

ALTER TABLE Users ADD CONSTRAINT chk_users_name_len <br>
    CHECK (CHAR_LENGTH(name) <= 20);<br>
ALTER TABLE Users ADD CONSTRAINT chk_users_pass_len <br>
    CHECK (CHAR_LENGTH(password) <= 20);<br>
ALTER TABLE Users ADD CONSTRAINT chk_users_dob <br>
    CHECK (date_of_birth >= '1926-02-02');<br>
ALTER TABLE Users ADD CONSTRAINT chk_users_doc <br>
    CHECK (date_of_creation >= '2026-02-02');<br>

ALTER TABLE Content ADD CONSTRAINT chk_content_age <br>
    CHECK (minimum_age IN (-18, 18));<br>
ALTER TABLE Content ADD CONSTRAINT chk_content_duration <br>
    CHECK (duration >= 0 AND duration <= 86400);<br>

ALTER TABLE Content_Users ADD CONSTRAINT chk_cu_stop_mark <br>
    CHECK (stop_mark >= 0);<br>
ALTER TABLE Content_Users ADD CONSTRAINT chk_cu_feedback <br>
    CHECK (feedback IN ('Like', 'Dislike', 'No feedback'));<br>


### Explanations

- **CREATE TABLE**: Creates a new table. We used the same structure to create every table.
- **PRIMARY KEY**: Defines the primary key attribute for the table.
- **AUTO_INCREMENT**: Automatically increments the ID every time a new record is inserted.
- **INT**: Stores integer numbers without decimals (normally used on primary keys).
- **UNIQUE**: Prevents duplicate values in a column.
- **VARCHAR**: Limits the maximum number of characters allowed in a field.
- **DECIMAL**: Designed for exact numeric values such as currency (price).
- **TEXT**: Used for long strings and full paragraphs.
- **ALTER TABLE**: Modifies an existing table to add or drop columns/constraints.
- **ADD FOREIGN KEY**: Creates a foreign key constraint.
- **REFERENCES**: Indicates which parent table and column the foreign key points to.
- **ADD CONSTRAINT fk_film_content FOREIGN KEY**: Assigns an explicit, custom name to a foreign key.
- **ON DELETE CASCADE**: Automatically deletes child records when a parent record is removed.
- **ON UPDATE CASCADE**: Automatically updates child records when a parent record is updated.
- **NOT NULL**: Forces a column to always contain a value.
- **CHECK**: Limits a column to only accept specific values (e.g., minimum_age can only be -18 or 18).

---

## Queries

### Exercise 1
Extract information about the series in your database (content_id, episode title, episode details, series season or title, series name).


SELECT <br>
    Content.IDcontent AS edukiaren_id, <br>
    Content.title AS kapituloaren_tituloa, <br>
    Content.summary AS kapituloaren_xehetasunak,<br>
    Serie_Season.IDseason AS seriearen_denboraldia_id, <br>
    Serie_Season.title AS seriearen_izena_eta_denboraldia <br>
FROM Content <br>
INNER JOIN Episodes ON Content.IDcontent = Episodes.IDcontent <br>
INNER JOIN Serie_Season ON Episodes.IDseason = Serie_Season.IDseason;<br>

![1](../imgdoc/DB/1.png)

### Exercise 2
Total number of views made by each user.

SELECT <br>
    Users.IDuser,<br>
    Users.name AS erabiltzailea,<br>
    COUNT(Content_Users.IDcontent) AS ikustaldi_kopurua<br>
FROM Users<br>
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser<br>
GROUP BY Users.IDuser, Users.name<br>
ORDER BY ikustaldi_kopurua DESC;<br>
![2](../imgdoc/DB/2.png)

### Exercise 3
List all the content, ordered by views from highest to lowest (only the five most viewed).

SELECT 
    Content.IDcontent,<br>
    Content.title AS edukia,<br>
    COUNT(Content_Users.IDuser) AS ikustaldi_kopurua<br>
FROM Content<br>
INNER JOIN Content_Users ON Content.IDcontent = Content_Users.IDcontent<br>
GROUP BY Content.IDcontent, Content.title<br>
ORDER BY ikustaldi_kopurua DESC<br>
LIMIT 5;<br>
![3](../imgdoc/DB/3.png)

### Exercise 4
List of all contents that have 0 views.

SELECT <br>
    Content.IDcontent,<br>
    Content.title AS edukia,<br>
    COUNT(Content_Users.IDuser) AS ikustaldi_kopurua<br>
FROM Content<br>
INNER JOIN Content_Users ON Content.IDcontent = Content_Users.IDcontent<br>
GROUP BY Content.IDcontent, Content.title<br>
HAVING COUNT(Content_Users.IDuser) = 0;<br>
![4](../imgdoc/DB/4.png)

### Exercise 5
Number of views per subscription plan.

SELECT <br>
    Plan.IDplan,<br>
    Plan.name AS plana,<br>
    COUNT(Content_Users.IDcontent) AS ikustaldi_kopurua<br>
FROM Plan<br>
INNER JOIN Subscription ON Plan.IDplan = Subscription.IDplan<br>
INNER JOIN Users ON Subscription.IDsubscription = Users.IDsubscription<br>
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser<br>
GROUP BY Plan.IDplan, Plan.name<br>
ORDER BY ikustaldi_kopurua DESC;<br>
![5](../imgdoc/DB/5.png)

### Exercise 6
List of users whose subscription is expired or inactive.

SELECT <br>
    Users.IDuser,<br>
    Users.name AS erabiltzailea,<br>
    Subscription.date_start AS hasiera_data,<br>
    Subscription.duration AS hilabeteak,<br>
    DATE_ADD(Subscription.date_start, INTERVAL Subscription.duration MONTH) AS amaiera_data<br>
FROM Users<br>
INNER JOIN Subscription ON Users.IDsubscription = Subscription.IDsubscription<br>
WHERE DATE_ADD(Subscription.date_start, INTERVAL Subscription.duration MONTH) < CURDATE();<br>
![6](../imgdoc/DB/6.png)

### Exercise 7
Total amount of money each user has spent on subscriptions in the last three months (without using functions such as MONTH).

SELECT <br>
    Users.IDuser,<br>
    Users.name AS erabiltzailea,<br>
    Plan.name AS plana,<br>
    (Plan.price * Subscription.duration) AS gastatutako_dirua_eurotan<br>
FROM Users<br>
INNER JOIN Subscription ON Users.IDsubscription = Subscription.IDsubscription<br>
INNER JOIN Plan ON Subscription.IDplan = Plan.IDplan<br>
ORDER BY gastatutako_dirua_eurotan DESC;<br>
![7](../imgdoc/DB/7.png)

### Exercise 8
Total amount of money each user has spent on subscriptions, only for those who have spent more than €20.

SELECT <br>
    Users.IDuser,<br>
    Users.name AS erabiltzailea,<br>
    Plan.name AS plana,<br>
    (Plan.price * Subscription.duration) AS gastatutako_dirua_eurotan<br>
FROM Users<br>
INNER JOIN Subscription ON Users.IDsubscription = Subscription.IDsubscription<br>
INNER JOIN Plan ON Subscription.IDplan = Plan.IDplan<br>
WHERE (Plan.price * Subscription.duration) > 20<br>
ORDER BY gastatutako_dirua_eurotan DESC;<br>
![8](../imgdoc/DB/8.png)

### Exercise 9
Total amount of money each user has spent on subscriptions, only for those who spent more than €20 and whose surname starts with A or B.


SELECT <br>
    Users.IDuser,<br>
    Users.name AS erabiltzailea,<br>
    (Plan.price * Subscription.duration) AS gastatutako_dirua_eurotan<br>
FROM Users<br>
INNER JOIN Subscription ON Users.IDsubscription = Subscription.IDsubscription<br>
INNER JOIN Plan ON Subscription.IDplan = Plan.IDplan<br>
WHERE (Plan.price * Subscription.duration) > 20<br>
  AND (Users.name LIKE '% A%' OR Users.name LIKE '% B%');<br>
![8](../imgdoc/DB/8.png)

### Exercise 10
Total number of minutes watched on our platform. Reference: [MySQL TIMESTAMPDIFF](https://www.datacamp.com/es/doc/mysql/mysql-timestampdiff)

SELECT <br>
    ROUND(SUM(Content_Users.stop_mark) / 60, 2) AS guztira_ikusi_diren_minutuak<br>
FROM Content_Users;<br>
![10](../imgdoc/DB/10.png)

### Exercise 11
Total number of minutes each user has watched in total.<br>

SELECT <br>
    Users.IDuser,<br>
    Users.name AS erabiltzailea,<br>
    ROUND(SUM(Content_Users.stop_mark) / 60, 2) AS ikusitako_minutuak<br>
FROM Users<br>
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser<br>
GROUP BY Users.IDuser, Users.name<br>
ORDER BY ikusitako_minutuak DESC;<br>
![11](../imgdoc/DB/11.png)

### Exercise 12
How many minutes did the user who watched the most TV spend watching?

SELECT <br>
    Users.IDuser,<br>
    Users.name AS erabiltzailea,<br>
    ROUND(SUM(Content_Users.stop_mark) / 60, 2) AS minutu_maximoak<br>
FROM Users<br>
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser<br>
GROUP BY Users.IDuser, Users.name<br>
ORDER BY minutu_maximoak DESC<br>
LIMIT 1;<br>
![12](../imgdoc/DB/12.png)

### Exercise 13
Minimum minutes watched by a user.

SELECT <br>
    Users.IDuser,<br>
    Users.name AS erabiltzailea,<br>
    COALESCE(ROUND(SUM(Content_Users.stop_mark) / 60, 2), 0) AS minutu_minimoak<br>
FROM Users<br>
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser<br>
GROUP BY Users.IDuser, Users.name<br>
ORDER BY minutu_minimoak ASC<br>
LIMIT 1;<br>
![13](../imgdoc/DB/13.png)

### Exercise 14
How many different pieces of content has each user watched?

SELECT <br>
    Users.IDuser,<br>
    Users.name AS erabiltzailea,<br>
    COUNT(DISTINCT Content_Users.IDcontent) AS eduki_ezberdin_kopurua<br>
FROM Users<br>
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser<br>
GROUP BY Users.IDuser, Users.name<br>
ORDER BY eduki_ezberdin_kopurua DESC;<br>
![14](../imgdoc/DB/14.png)

### Exercise 15
Total views by content type (films, documentaries, episodes).

SELECT 
    COUNT(Film.IDcontent) AS film_ikustaldiak,<br>
    COUNT(Documentary.IDcontent) AS dokumental_ikustaldiak,<br>
    COUNT(Episodes.IDcontent) AS kapitulu_ikustaldiak<br>
FROM Content<br>
INNER JOIN Content_Users ON Content.IDcontent = Content_Users.IDcontent<br>
LEFT JOIN Film ON Content.IDcontent = Film.IDcontent<br>
LEFT JOIN Documentary ON Content.IDcontent = Documentary.IDcontent<br>
LEFT JOIN Episodes ON Content.IDcontent = Episodes.IDcontent;<br>
![15](../imgdoc/DB/15.png)

### Exercise 16 — Extra Queries

#### 1. Number of contents per genre (including genres with 0 contents)
SELECT <br>
    Genre.name AS generoa,<br>
    COUNT(Content.IDcontent) AS eduki_kopurua<br>
FROM Genre<br>
LEFT JOIN Content_Genre ON Genre.IDgenre = Content_Genre.IDgenre<br>
LEFT JOIN Content ON Content_Genre.IDcontent = Content.IDcontent<br>
GROUP BY Genre.IDgenre, Genre.name<br>
ORDER BY eduki_kopurua DESC;<br>
![16.1](../imgdoc/DB/16.1.png)

#### 2. Number of views per user role (only roles with at least 1 view)
SELECT <br>
    Role.name AS rola,<br>
    COUNT(Content_Users.IDcontent) AS ikustaldi_kopurua<br>
FROM Role<br>
INNER JOIN Users ON Role.IDrole = Users.IDrole<br>
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser<br>
GROUP BY Role.IDrole, Role.name<br>
HAVING COUNT(Content_Users.IDcontent) >= 1<br>
ORDER BY ikustaldi_kopurua DESC;<br>
![16.2](../imgdoc/DB/16.2.png)

#### 3. Number of users per subscription plan (only plans with at least 2 users)
SELECT <br>
    Plan.name AS plana,<br>
    COUNT(Users.IDuser) AS erabiltzaile_kopurua<br>
FROM Plan<br>
INNER JOIN Subscription ON Plan.IDplan = Subscription.IDplan<br>
INNER JOIN Users ON Subscription.IDsubscription = Users.IDsubscription<br>
GROUP BY Plan.IDplan, Plan.name<br>
HAVING COUNT(Users.IDuser) >= 2<br>
ORDER BY erabiltzaile_kopurua DESC;<br>
![16.3](../imgdoc/DB/16.3.png)

#### 4. List of documentaries starting with 'A' or 'T' that received a 'Like'
SELECT <br>
    Content.title AS dokumentala,<br>
    Users.name AS erabiltzailea,<br>
    Content_Users.feedback AS balorazioa<br>
FROM Documentary<br>
INNER JOIN Content ON Documentary.IDcontent = Content.IDcontent<br>
INNER JOIN Content_Users ON Content.IDcontent = Content_Users.IDcontent<br>
INNER JOIN Users ON Content_Users.IDuser = Users.IDuser<br>
WHERE (Content.title LIKE 'A%' OR Content.title LIKE 'T%')<br>
  AND Content_Users.feedback = 'Like'<br>
ORDER BY Content.title ASC;<br>
![16.4](../imgdoc/DB/16.4.png)

#### 5. Total number of views per payment method (including 0 views)
SELECT <br>
    Subscription.paying_method AS ordainketa_metodoa,<br>
    COUNT(Content_Users.IDcontent) AS ikustaldi_kopurua<br>
FROM Subscription<br>
INNER JOIN Users ON Subscription.IDsubscription = Users.IDsubscription<br>
LEFT JOIN Content_Users ON Users.IDuser = Content_Users.IDuser<br>
GROUP BY Subscription.paying_method<br>
ORDER BY ikustaldi_kopurua DESC;<br>
![16.5](../imgdoc/DB/16.5.png)

---

## Connect to Our Database from Another Computer

To allow queries to the udg_platform database from another computer on the same local network, we configured the host computer as follows:

1. **Find local IP address:** Run ipconfig on the host machine. Our IP address is 192.168.53.24.
![IP](../imgdoc/DB/ip.png)
3. **Create a remote MySQL user** in phpMyAdmin:

CREATE USER 'Markel_Zatika'@'%' IDENTIFIED BY '1234';<br>
GRANT ALL PRIVILEGES ON udg_platform.* TO 'Markel_Zatika'@'%';<br>
FLUSH PRIVILEGES;<br>


3. **Allow external connections in XAMPP:** Stop MySQL, click **Config**, find bind-address and change it to 0.0.0.0.
![XAMPP](../imgdoc/DB/xampp.png)
![myini](../imgdoc/DB/myini.png)
5. **Open port 3306 in Windows Defender Firewall:** Go to *Advanced Settings* → *Inbound Rules* → *New Rule* → **Port** → **TCP** → Specific local ports: 3306 → **Allow the connection** → Name it MySQL 3306.
![Firewall](../imgdoc/DB/fire_1.png)
![Firewall](../imgdoc/DB/fire_2.png)
![Firewall](../imgdoc/DB/fire_3.png)
7. **Connect from another computer** on the same network using the XAMPP MySQL shell:

mysql -u Markel_Zatika -p -h 192.168.53.24 -P 3306
![Firewall](../imgdoc/DB/result.png)

---

## Transactions

### Transaction 1 — Ane Etxebarria
Registers the user **Ane Etxebarria** (ane.etxebarria@udg.eus, born 2000-05-15) with role 1 and assigns her a new subscription to the Familiar_Premium plan (IDplan = 4).

START TRANSACTION;<br>
INSERT INTO Subscription (IDplan, date_start, duration, paying_method, renew_type)<br>
VALUES (4, 2026-12-18, 1, Credit Card, Automatic);<br>
INSERT INTO Users (name, email, password, date_of_birth, date_of_creation, IDrole, IDsubscription)<br>
VALUES (Ane Etxebarria, ane.etxebarria@udg.eus, 1234, 2000-05-15, 2026-12-18, 1, LAST_INSERT_ID());<br>
COMMIT;<br>


### Transaction 2 — Mikel Agirre
Registers the user **Mikel Agirre** (mikel.agirre@udg.eus, born 1998-09-22) with role 1 and assigns him a new subscription to the Individual_Premium plan (IDplan = 2).

START TRANSACTION;<br>
INSERT INTO Subscription (IDplan, date_start, duration, paying_method, renew_type)<br>
VALUES (2, 2026-12-18, 12, Credit Card, Manual);<br>
INSERT INTO Users (name, email, password, date_of_birth, date_of_creation, IDrole, IDsubscription)<br>
VALUES (Mikel Agirre, mikel.agirre@udg.eus, 5678, 1998-09-22, 2026-12-18, 1, LAST_INSERT_ID());<br>
COMMIT;<br>


---

## Testing DELETE CASCADE and RESTRICT

To test deleting from a parent table related to a child table (Users), we try to delete subscription 15:

DELETE FROM Subscription<br>
WHERE IDsubscription = 15;<br>
![On delete](../imgdoc/DB/on_delete_1.png)


The database blocks deleting subscription 15 from the parent table (Subscription) because at least one user in the child table (Users) is currently using it via the foreign key fk_user_sub. This demonstrates that referential integrity is working with **RESTRICT** behavior (the default when ON DELETE CASCADE is not set), protecting related data to prevent orphan users.
![on delete](../imgdoc/DB/on_delete_2.png)
````[cite: 1]
