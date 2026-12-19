---
layout: page
title: Datu-Baseak
---
# Datu baseak - Proiektuaren Dokumentazioa
# Database Documentation — UDG_Platform
# Database Documentation — UDG_Platform

We will be using our previous database for this new project.

## Table of Contents

- [E/R Diagram](#er-diagram)
- [3NF Normalized Relational Model](#3nf-normalized-relational-model)
- [MariaDB Implementation (CREATE TABLE)](#mariadb-implementation-create-table)
- [Foreign Keys](#foreign-keys)
- [Populating the Database (AI Prompt)](#populating-the-database-ai-prompt)
- [Database Restrictions](#database-restrictions)
- [Queries](#queries)
- [Connect to Our Database from Another Computer](#connect-to-our-database-from-another-computer)
- [Transactions](#transactions)
- [Testing DELETE CASCADE and RESTRICT](#testing-delete-cascade-and-restrict)

---

## E/R Diagram

This is our previous E/R diagram.

---

## 3NF Normalized Relational Model

| Table / Entity | Primary Key (PK) | Foreign Keys (FK) | Attributes |
| :--- | :--- | :--- | :--- |
| **Plan** | `IDplanSS` | — | `name`, `price`, `description` |
| **Subscription** | `IDsubscription` | `IDplan` | `paying method`, `renew type`, `duration`, `date start` |
| **Users** | `IDuser` | `IDsubscription`, `IDrole` | `Name`, `password`, `date of birth`, `date of creation`, `email` |
| **Role** | `IDrole` | — | `Name` |
| **Content** | `IDcontent` | — | `title`, `minimun age`, `duration`, `sumary` |
| **Film** | `IDcontent` | `IDcontent` | — |
| **Documentary** | `IDcontent` | `IDcontent` | — |
| **Episodes** | `IDcontent` | `IDcontent`, `IDseason` | — |
| **Serie / season** | `IDseason` | — | `title` |
| **Content + role** | `IDrole`, `IDcontent` | `IDrole`, `IDcontent` | — |
| **Content + users** | `IDusers`, `IDcontent`, `time stamp`, `stop mark`, `feedback` | `IDusers`, `IDcontent` | — |
| **Content + Genre** | `IDGenre`, `IDcontent` | `IDGenre`, `IDcontent` | — |
| **Genre** | `IDgenre` | `IDgenre(Group)` | `name` |

And this is our previous Access database: [Google Drive Link](https://drive.google.com/file/d/1aKd9oj-p5mWh4nuOMT4a-Abts5O2C_e6/view?usp=drive_link)

---

## MariaDB Implementation (`CREATE TABLE`)

For now on, we started implementing our database into MariaDB. To achieve this we created all the tables with the command `CREATE TABLE`.

Here is an example of the command used to create the tables:

```sql
CREATE TABLE Plan ( 
    IDplan int AUTO_INCREMENT PRIMARY KEY, 
    name UNIQUE varchar(50), 
    price decimal(10,2), 
    description text 
);
```

We used the same structure to create every table:

```sql
CREATE TABLE Role ( 
    IDrole int AUTO_INCREMENT PRIMARY KEY, 
    name UNIQUE varchar(50) 
); 

CREATE TABLE Content ( 
    IDcontent int AUTO_INCREMENT PRIMARY KEY, 
    title varchar(80), 
    minimum_age int, 
    duration int, 
    summary text 
); 

CREATE TABLE Serie_Season ( 
    IDseason int AUTO_INCREMENT PRIMARY KEY, 
    title varchar(80) 
); 

CREATE TABLE Genre ( 
    IDgenre int AUTO_INCREMENT PRIMARY KEY, 
    IDgenre_group int,
    name UNIQUE varchar(50)
); 

CREATE TABLE Subscription ( 
    IDsubscription int AUTO_INCREMENT PRIMARY KEY, 
    IDplan int, 
    paying_method varchar(50),
    renew_type varchar(50), 
    duration int, 
    date_start date 
); 

CREATE TABLE Users ( 
    IDuser int AUTO_INCREMENT PRIMARY KEY, 
    IDsubscription int, 
    IDrole int, 
    name UNIQUE varchar(30),
    password varchar(50),
    date_of_birth date, 
    date_of_creation date, 
    email varchar(100) 
); 

CREATE TABLE Film ( 
    IDcontent int PRIMARY KEY 
); 

CREATE TABLE Documentary ( 
    IDcontent int PRIMARY KEY
); 

CREATE TABLE Episodes ( 
    IDcontent int PRIMARY KEY, 
    IDseason int 
); 

CREATE TABLE Content_Role ( 
    IDrole int, 
    IDcontent int, 
    PRIMARY KEY (IDrole, IDcontent) 
); 

CREATE TABLE Content_Users ( 
    IDuser int, 
    IDcontent int, 
    time_stamp varchar(50),
    stop_mark int,
    feedback varchar(255), 
    PRIMARY KEY (IDuser, IDcontent, time_stamp) 
); 

CREATE TABLE Content_Genre ( 
    IDgenre int, 
    IDcontent int, 
    PRIMARY KEY (IDgenre, IDcontent) 
);
```

---

## Foreign Keys

Now, we will add the foreign keys to the SQL code:

```sql
-- 1. Subscription -> Plan
ALTER TABLE Subscription
ADD FOREIGN KEY (IDplan) REFERENCES Plan(IDplan);

-- 2. Users -> Subscription & Role
ALTER TABLE Users
ADD FOREIGN KEY (IDsubscription) REFERENCES Subscription(IDsubscription),
ADD FOREIGN KEY (IDrole) REFERENCES Role(IDrole);

-- 3. ISA Subtypes -> Content
ALTER TABLE film
ADD CONSTRAINT fk_film_content FOREIGN KEY (IDcontent) REFERENCES content(IDcontent) ON DELETE CASCADE ON UPDATE CASCADE; 

ALTER TABLE documentary 
ADD CONSTRAINT fk_doc_content FOREIGN KEY (IDcontent) REFERENCES content(IDcontent) ON DELETE CASCADE ON UPDATE CASCADE; 

ALTER TABLE episodes 
ADD CONSTRAINT fk_ep_content FOREIGN KEY (IDcontent) REFERENCES content(IDcontent) ON DELETE CASCADE ON UPDATE CASCADE, 
ADD CONSTRAINT fk_ep_season FOREIGN KEY (IDseason) REFERENCES serie_season(IDseason) ON DELETE CASCADE ON UPDATE CASCADE; 

-- 4. Junction Tables (N:M)
ALTER TABLE Content_Role
ADD FOREIGN KEY (IDrole) REFERENCES Role(IDrole),
ADD FOREIGN KEY (IDcontent) REFERENCES Content(IDcontent);

ALTER TABLE Content_Users
ADD FOREIGN KEY (IDuser) REFERENCES Users(IDuser),
ADD FOREIGN KEY (IDcontent) REFERENCES Content(IDcontent);

ALTER TABLE Content_Genre
ADD FOREIGN KEY (IDgenre) REFERENCES Genre(IDgenre),
ADD FOREIGN KEY (IDcontent) REFERENCES Content(IDcontent);

-- 5. Genre Recursive Relationship (Subgenres)
ALTER TABLE Genre
ADD FOREIGN KEY (IDgenre_group) REFERENCES Genre(IDgenre);
```

---

## Populating the Database (AI Prompt)

To put information into the database we sent our database structure to an AI and used the following prompt:

> I want you to populate my existing database, **UDG_Platform**, with realistic and consistent sample data.
> The database represents a streaming platform similar to Netflix. Your task is to generate realistic information for every table, following the existing database structure and relationships.
>
> ### 1. Important instructions
> - Use the exact table names and column names from my SQL code.
> - Respect all existing Primary Keys and Foreign Keys.
> - Generate realistic data, not random or meaningless values.
> - Make sure all IDs match correctly across related tables.
> - Respect the relationships between users, subscriptions, plans, content, genres, roles, and episodes.
> - Generate SQL `INSERT INTO` statements that I can execute directly in MySQL.
> - Insert data in the correct order to avoid Foreign Key errors.
> - Do not modify my existing database structure or create additional tables.
> - Do not add new columns or change existing data types.
>
> ### 2. Available subscription plans
> These are the **ONLY FOUR PLANS** available on our platform. Do not invent additional plans or modify their prices or characteristics.
>
> | Plan name | Monthly price | Description |
> | :--- | :--- | :--- |
> | `Individual_Basic` | 10€ | Personal plan to watch the content. Ads are included. |
> | `Individual_Premium` | 15€ | Personal plan to watch the content. Ads are not included. |
> | `Familiar_Basic` | 35€ | Family plan to watch the content. Maximum 5 users. Ads are included. |
> | `Familiar_Premium` | 50€ | Family plan to watch the content. Maximum 5 users. Ads are not included. |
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
> - **Content:** Populate the platform with realistic films, documentaries, and episodes (`minimum_age`: `-18` or `+18`; `duration`: integer in seconds, max 24 hours).
> - **Serie_Season:** Create realistic series and seasons. Each episode must belong to one series/season.
> - **Film, Documentary and Episodes:** Subtypes of Content. Every record must reference an existing Content ID and belong to only one subtype.
> - **Genre:** Create realistic genres and subgenres using the recursive relationship through `IDgenre_group`. Main genres should have a `NULL` parent ID.
> - **Content_Role:** `+18` content: Adults only. `-18` content: Both Adults and Kids.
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
> - Use simple MySQL `INSERT INTO` statements.
> - Verify that all foreign key references and business rules are respected.

*Note: The generated SQL script was around 2,600 lines, so it is not included in this document.*

---

## Database Restrictions

Now we add restrictions to the database:

```sql
USE UDG_Platform;

-- UNIQUE constraints
ALTER TABLE Plan ADD CONSTRAINT uq_plan_name UNIQUE (name);
ALTER TABLE Role ADD CONSTRAINT uq_role_name UNIQUE (name);
ALTER TABLE Users ADD CONSTRAINT uq_users_name UNIQUE (name);
ALTER TABLE Users ADD CONSTRAINT uq_users_email UNIQUE (email);

-- NOT NULL & DEFAULT constraints
ALTER TABLE Plan MODIFY name varchar(50) NOT NULL;
ALTER TABLE Plan MODIFY price decimal(10,2) NOT NULL;

ALTER TABLE Role MODIFY name varchar(50) NOT NULL;

ALTER TABLE Subscription MODIFY IDplan int NOT NULL;
ALTER TABLE Subscription MODIFY paying_method varchar(50) NOT NULL;
ALTER TABLE Subscription MODIFY renew_type varchar(50) NOT NULL DEFAULT 'Automatic';
ALTER TABLE Subscription MODIFY duration int NOT NULL;
ALTER TABLE Subscription MODIFY date_start date NOT NULL;

ALTER TABLE Users MODIFY IDsubscription int NOT NULL;
ALTER TABLE Users MODIFY IDrole int NOT NULL;
ALTER TABLE Users MODIFY name varchar(30) NOT NULL;
ALTER TABLE Users MODIFY password varchar(50) NOT NULL;
ALTER TABLE Users MODIFY date_of_birth date NOT NULL;
ALTER TABLE Users MODIFY date_of_creation date NOT NULL;
ALTER TABLE Users MODIFY email varchar(100) NOT NULL;

ALTER TABLE Content MODIFY title varchar(80) NOT NULL;
ALTER TABLE Content MODIFY minimum_age int NOT NULL;
ALTER TABLE Content MODIFY duration int NOT NULL DEFAULT 0;

ALTER TABLE Serie_Season MODIFY title varchar(80) NOT NULL;

ALTER TABLE Genre MODIFY name varchar(50) NOT NULL;

ALTER TABLE Episodes MODIFY IDseason int NOT NULL;

ALTER TABLE Content_Users MODIFY stop_mark int NOT NULL DEFAULT 0;
ALTER TABLE Content_Users MODIFY feedback varchar(255) NOT NULL DEFAULT 'No feedback';

-- CHECK constraints
ALTER TABLE Plan ADD CONSTRAINT chk_plan_name 
    CHECK (name IN ('Individual_Basic', 'Individual_Premium', 'Familiar_Basic', 'Familiar_Premium'));
ALTER TABLE Plan ADD CONSTRAINT chk_plan_price 
    CHECK (price > 0);

ALTER TABLE Role ADD CONSTRAINT chk_role_name 
    CHECK (name IN ('Adults', 'Kids'));

ALTER TABLE Subscription ADD CONSTRAINT chk_sub_payment 
    CHECK (paying_method IN ('Credit Card', 'Debit Card', 'Electronic Wallets', 'Cryptocurrencies'));
ALTER TABLE Subscription ADD CONSTRAINT chk_sub_renew 
    CHECK (renew_type IN ('Automatic', 'Manual'));
ALTER TABLE Subscription ADD CONSTRAINT chk_sub_duration 
    CHECK (duration >= 1 AND duration <= 12);
ALTER TABLE Subscription ADD CONSTRAINT chk_sub_date_start 
    CHECK (date_start >= '2026-02-02');

ALTER TABLE Users ADD CONSTRAINT chk_users_name_len 
    CHECK (CHAR_LENGTH(name) <= 20);
ALTER TABLE Users ADD CONSTRAINT chk_users_pass_len 
    CHECK (CHAR_LENGTH(password) <= 20);
ALTER TABLE Users ADD CONSTRAINT chk_users_dob 
    CHECK (date_of_birth >= '1926-02-02');
ALTER TABLE Users ADD CONSTRAINT chk_users_doc 
    CHECK (date_of_creation >= '2026-02-02');

ALTER TABLE Content ADD CONSTRAINT chk_content_age 
    CHECK (minimum_age IN (-18, 18));
ALTER TABLE Content ADD CONSTRAINT chk_content_duration 
    CHECK (duration >= 0 AND duration <= 86400);

ALTER TABLE Content_Users ADD CONSTRAINT chk_cu_stop_mark 
    CHECK (stop_mark >= 0);
ALTER TABLE Content_Users ADD CONSTRAINT chk_cu_feedback 
    CHECK (feedback IN ('Like', 'Dislike', 'No feedback'));
```

### Explanations

- **`CREATE TABLE`**: Creates a new table. We used the same structure to create every table.
- **`PRIMARY KEY`**: Defines the primary key attribute for the table.
- **`AUTO_INCREMENT`**: Automatically increments the ID every time a new record is inserted.
- **`INT`**: Stores integer numbers without decimals (normally used on primary keys).
- **`UNIQUE`**: Prevents duplicate values in a column.
- **`VARCHAR`**: Limits the maximum number of characters allowed in a field.
- **`DECIMAL`**: Designed for exact numeric values such as currency (`price`).
- **`TEXT`**: Used for long strings and full paragraphs.
- **`ALTER TABLE`**: Modifies an existing table to add or drop columns/constraints.
- **`ADD FOREIGN KEY`**: Creates a foreign key constraint.
- **`REFERENCES`**: Indicates which parent table and column the foreign key points to.
- **`ADD CONSTRAINT fk_film_content FOREIGN KEY`**: Assigns an explicit, custom name to a foreign key.
- **`ON DELETE CASCADE`**: Automatically deletes child records when a parent record is removed.
- **`ON UPDATE CASCADE`**: Automatically updates child records when a parent record is updated.
- **`NOT NULL`**: Forces a column to always contain a value.
- **`CHECK`**: Limits a column to only accept specific values (e.g., `minimum_age` can only be `-18` or `18`).

---

## Queries

### Exercise 1
Extract information about the series in your database (`content_id`, episode title, episode details, series season or title, series name).

```sql
SELECT 
    Content.IDcontent AS edukiaren_id, 
    Content.title AS kapituloaren_tituloa, 
    Content.summary AS kapituloaren_xehetasunak,
    Serie_Season.IDseason AS seriearen_denboraldia_id, 
    Serie_Season.title AS seriearen_izena_eta_denboraldia 
FROM Content 
INNER JOIN Episodes ON Content.IDcontent = Episodes.IDcontent 
INNER JOIN Serie_Season ON Episodes.IDseason = Serie_Season.IDseason;
```

### Exercise 2
Total number of views made by each user.

```sql
SELECT 
    Users.IDuser,
    Users.name AS erabiltzailea,
    COUNT(Content_Users.IDcontent) AS ikustaldi_kopurua
FROM Users
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser
GROUP BY Users.IDuser, Users.name
ORDER BY ikustaldi_kopurua DESC;
```

### Exercise 3
List all the content, ordered by views from highest to lowest (only the five most viewed).

```sql
SELECT 
    Content.IDcontent,
    Content.title AS edukia,
    COUNT(Content_Users.IDuser) AS ikustaldi_kopurua
FROM Content
INNER JOIN Content_Users ON Content.IDcontent = Content_Users.IDcontent
GROUP BY Content.IDcontent, Content.title
ORDER BY ikustaldi_kopurua DESC
LIMIT 5;
```

### Exercise 4
List of all contents that have 0 views.

```sql
SELECT 
    Content.IDcontent,
    Content.title AS edukia,
    COUNT(Content_Users.IDuser) AS ikustaldi_kopurua
FROM Content
INNER JOIN Content_Users ON Content.IDcontent = Content_Users.IDcontent
GROUP BY Content.IDcontent, Content.title
HAVING COUNT(Content_Users.IDuser) = 0;
```

### Exercise 5
Number of views per subscription plan.

```sql
SELECT 
    Plan.IDplan,
    Plan.name AS plana,
    COUNT(Content_Users.IDcontent) AS ikustaldi_kopurua
FROM Plan
INNER JOIN Subscription ON Plan.IDplan = Subscription.IDplan
INNER JOIN Users ON Subscription.IDsubscription = Users.IDsubscription
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser
GROUP BY Plan.IDplan, Plan.name
ORDER BY ikustaldi_kopurua DESC;
```

### Exercise 6
List of users whose subscription is expired or inactive.

```sql
SELECT 
    Users.IDuser,
    Users.name AS erabiltzailea,
    Subscription.date_start AS hasiera_data,
    Subscription.duration AS hilabeteak,
    DATE_ADD(Subscription.date_start, INTERVAL Subscription.duration MONTH) AS amaiera_data
FROM Users
INNER JOIN Subscription ON Users.IDsubscription = Subscription.IDsubscription
WHERE DATE_ADD(Subscription.date_start, INTERVAL Subscription.duration MONTH) < CURDATE();
```

### Exercise 7
Total amount of money each user has spent on subscriptions in the last three months (without using functions such as `MONTH`).

```sql
SELECT 
    Users.IDuser,
    Users.name AS erabiltzailea,
    Plan.name AS plana,
    (Plan.price * Subscription.duration) AS gastatutako_dirua_eurotan
FROM Users
INNER JOIN Subscription ON Users.IDsubscription = Subscription.IDsubscription
INNER JOIN Plan ON Subscription.IDplan = Plan.IDplan
ORDER BY gastatutako_dirua_eurotan DESC;
```

### Exercise 8
Total amount of money each user has spent on subscriptions, only for those who have spent more than €20.

```sql
SELECT 
    Users.IDuser,
    Users.name AS erabiltzailea,
    Plan.name AS plana,
    (Plan.price * Subscription.duration) AS gastatutako_dirua_eurotan
FROM Users
INNER JOIN Subscription ON Users.IDsubscription = Subscription.IDsubscription
INNER JOIN Plan ON Subscription.IDplan = Plan.IDplan
WHERE (Plan.price * Subscription.duration) > 20
ORDER BY gastatutako_dirua_eurotan DESC;
```

### Exercise 9
Total amount of money each user has spent on subscriptions, only for those who spent more than €20 and whose surname starts with A or B.

```sql
SELECT 
    Users.IDuser,
    Users.name AS erabiltzailea,
    (Plan.price * Subscription.duration) AS gastatutako_dirua_eurotan
FROM Users
INNER JOIN Subscription ON Users.IDsubscription = Subscription.IDsubscription
INNER JOIN Plan ON Subscription.IDplan = Plan.IDplan
WHERE (Plan.price * Subscription.duration) > 20
  AND (Users.name LIKE '% A%' OR Users.name LIKE '% B%');
```

### Exercise 10
Total number of minutes watched on our platform. Reference: [MySQL TIMESTAMPDIFF](https://www.datacamp.com/es/doc/mysql/mysql-timestampdiff)

```sql
SELECT 
    ROUND(SUM(Content_Users.stop_mark) / 60, 2) AS guztira_ikusi_diren_minutuak
FROM Content_Users;
```

### Exercise 11
Total number of minutes each user has watched in total.

```sql
SELECT 
    Users.IDuser,
    Users.name AS erabiltzailea,
    ROUND(SUM(Content_Users.stop_mark) / 60, 2) AS ikusitako_minutuak
FROM Users
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser
GROUP BY Users.IDuser, Users.name
ORDER BY ikusitako_minutuak DESC;
```

### Exercise 12
How many minutes did the user who watched the most TV spend watching?

```sql
SELECT 
    Users.IDuser,
    Users.name AS erabiltzailea,
    ROUND(SUM(Content_Users.stop_mark) / 60, 2) AS minutu_maximoak
FROM Users
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser
GROUP BY Users.IDuser, Users.name
ORDER BY minutu_maximoak DESC
LIMIT 1;
```

### Exercise 13
Minimum minutes watched by a user.

```sql
SELECT 
    Users.IDuser,
    Users.name AS erabiltzailea,
    COALESCE(ROUND(SUM(Content_Users.stop_mark) / 60, 2), 0) AS minutu_minimoak
FROM Users
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser
GROUP BY Users.IDuser, Users.name
ORDER BY minutu_minimoak ASC
LIMIT 1;
```

### Exercise 14
How many different pieces of content has each user watched?

```sql
SELECT 
    Users.IDuser,
    Users.name AS erabiltzailea,
    COUNT(DISTINCT Content_Users.IDcontent) AS eduki_ezberdin_kopurua
FROM Users
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser
GROUP BY Users.IDuser, Users.name
ORDER BY eduki_ezberdin_kopurua DESC;
```

### Exercise 15
Total views by content type (films, documentaries, episodes).

```sql
SELECT 
    COUNT(Film.IDcontent) AS film_ikustaldiak,
    COUNT(Documentary.IDcontent) AS dokumental_ikustaldiak,
    COUNT(Episodes.IDcontent) AS kapitulu_ikustaldiak
FROM Content
INNER JOIN Content_Users ON Content.IDcontent = Content_Users.IDcontent
LEFT JOIN Film ON Content.IDcontent = Film.IDcontent
LEFT JOIN Documentary ON Content.IDcontent = Documentary.IDcontent
LEFT JOIN Episodes ON Content.IDcontent = Episodes.IDcontent;
```

### Exercise 16 — Extra Queries

#### 1. Number of contents per genre (including genres with 0 contents)
```sql
SELECT 
    Genre.name AS generoa,
    COUNT(Content.IDcontent) AS eduki_kopurua
FROM Genre
LEFT JOIN Content_Genre ON Genre.IDgenre = Content_Genre.IDgenre
LEFT JOIN Content ON Content_Genre.IDcontent = Content.IDcontent
GROUP BY Genre.IDgenre, Genre.name
ORDER BY eduki_kopurua DESC;
```

#### 2. Number of views per user role (only roles with at least 1 view)
```sql
SELECT 
    Role.name AS rola,
    COUNT(Content_Users.IDcontent) AS ikustaldi_kopurua
FROM Role
INNER JOIN Users ON Role.IDrole = Users.IDrole
INNER JOIN Content_Users ON Users.IDuser = Content_Users.IDuser
GROUP BY Role.IDrole, Role.name
HAVING COUNT(Content_Users.IDcontent) >= 1
ORDER BY ikustaldi_kopurua DESC;
```

#### 3. Number of users per subscription plan (only plans with at least 2 users)
```sql
SELECT 
    Plan.name AS plana,
    COUNT(Users.IDuser) AS erabiltzaile_kopurua
FROM Plan
INNER JOIN Subscription ON Plan.IDplan = Subscription.IDplan
INNER JOIN Users ON Subscription.IDsubscription = Users.IDsubscription
GROUP BY Plan.IDplan, Plan.name
HAVING COUNT(Users.IDuser) >= 2
ORDER BY erabiltzaile_kopurua DESC;
```

#### 4. List of documentaries starting with 'A' or 'T' that received a 'Like'
```sql
SELECT 
    Content.title AS dokumentala,
    Users.name AS erabiltzailea,
    Content_Users.feedback AS balorazioa
FROM Documentary
INNER JOIN Content ON Documentary.IDcontent = Content.IDcontent
INNER JOIN Content_Users ON Content.IDcontent = Content_Users.IDcontent
INNER JOIN Users ON Content_Users.IDuser = Users.IDuser
WHERE (Content.title LIKE 'A%' OR Content.title LIKE 'T%')
  AND Content_Users.feedback = 'Like'
ORDER BY Content.title ASC;
```

#### 5. Total number of views per payment method (including 0 views)
```sql
SELECT 
    Subscription.paying_method AS ordainketa_metodoa,
    COUNT(Content_Users.IDcontent) AS ikustaldi_kopurua
FROM Subscription
INNER JOIN Users ON Subscription.IDsubscription = Users.IDsubscription
LEFT JOIN Content_Users ON Users.IDuser = Content_Users.IDuser
GROUP BY Subscription.paying_method
ORDER BY ikustaldi_kopurua DESC;
```

---

## Connect to Our Database from Another Computer

To allow queries to the `udg_platform` database from another computer on the same local network, we configured the host computer as follows:

1. **Find local IP address:** Run `ipconfig` on the host machine. Our IP address is `192.168.53.24`.
2. **Create a remote MySQL user** in phpMyAdmin:

```sql
CREATE USER 'Markel_Zatika'@'%' IDENTIFIED BY '1234';
GRANT ALL PRIVILEGES ON udg_platform.* TO 'Markel_Zatika'@'%';
FLUSH PRIVILEGES;
```

3. **Allow external connections in XAMPP:** Stop MySQL, click **Config**, find `bind-address` and change it to `0.0.0.0`.
4. **Open port 3306 in Windows Defender Firewall:** Go to *Advanced Settings* → *Inbound Rules* → *New Rule* → **Port** → **TCP** → Specific local ports: `3306` → **Allow the connection** → Name it `MySQL 3306`.
5. **Connect from another computer** on the same network using the XAMPP MySQL shell:

```bash
mysql -u Markel_Zatika -p -h 192.168.53.24 -P 3306
```

---

## Transactions

### Transaction 1 — Ane Etxebarria
Registers the user **Ane Etxebarria** (`ane.etxebarria@udg.eus`, born `2000-05-15`) with role `1` and assigns her a new subscription to the `Familiar_Premium` plan (`IDplan = 4`).

```sql
START TRANSACTION;
INSERT INTO Subscription (IDplan, date_start, duration, paying_method, renew_type)
VALUES (4, '2026-12-18', 1, 'Credit Card', 'Automatic');
INSERT INTO Users (name, email, password, date_of_birth, date_of_creation, IDrole, IDsubscription)
VALUES ('Ane Etxebarria', 'ane.etxebarria@udg.eus', '1234', '2000-05-15', '2026-12-18', 1, LAST_INSERT_ID());
COMMIT;
```

### Transaction 2 — Mikel Agirre
Registers the user **Mikel Agirre** (`mikel.agirre@udg.eus`, born `1998-09-22`) with role `1` and assigns him a new subscription to the `Individual_Premium` plan (`IDplan = 2`).

```sql
START TRANSACTION;
INSERT INTO Subscription (IDplan, date_start, duration, paying_method, renew_type)
VALUES (2, '2026-12-18', 12, 'Credit Card', 'Manual');
INSERT INTO Users (name, email, password, date_of_birth, date_of_creation, IDrole, IDsubscription)
VALUES ('Mikel Agirre', 'mikel.agirre@udg.eus', '5678', '1998-09-22', '2026-12-18', 1, LAST_INSERT_ID());
COMMIT;
```

---

## Testing `DELETE CASCADE` and `RESTRICT`

To test deleting from a parent table related to a child table (`Users`), we try to delete subscription `15`:

```sql
DELETE FROM Subscription
WHERE IDsubscription = 15;
```

The database blocks deleting subscription `15` from the parent table (`Subscription`) because at least one user in the child table (`Users`) is currently using it via the foreign key `fk_user_sub`. This demonstrates that referential integrity is working with **RESTRICT** behavior (the default when `ON DELETE CASCADE` is not set), protecting related data to prevent orphan users.
````[cite: 1]
