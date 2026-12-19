---
layout: page
title: Datu-Baseak
---
# Datu baseak - Proiektuaren Dokumentazioa
# Database Documentation — UDG_Platform

We will be using our previous database for this new project.

## E/R Diagram

This is our previous E/R diagram:

![E/R Diagram](imagenes/01_er_diagram.png)

## 3NF Normalized Relational Model

| Table / Entity | Primary Key (PK) | Foreign Keys (FK) | Attributes |
| --- | --- | --- | --- |
| Plan | IDplanSS | — | name, price, description |
| Subscription | IDsubscription | IDplan | paying method, renew type, duration, date start |
| Users | IDuser | IDsubscription, IDrole | Name, password, date of birth, date of creation, email |
| Role | IDrole | — | Name |
| Content | IDcontent | — | title, minimun age, duration, sumary |
| Film | IDcontent | IDcontent | — |
| Documentary | IDcontent | IDcontent | — |
| Episodes | IDcontent | IDcontent, IDseason | — |
| Serie / season | IDseason | — | title |
| Content + role | IDrole, IDcontent | IDrole, IDcontent | — |
| Content + users | IDusers, IDcontent, time stamp, stop mark, feedback | IDusers, IDcontent | — |
| Content + Genre | IDGenre, IDcontent | IDGenre, IDcontent | — |
| Genre | IDgenre | IDgenre(Group) | name |

And this is our previous Access: [Google Drive Link](https://drive.google.com/file/d/1aKd9oj-p5mWh4nuOMT4a-Abts5O2C_e6/view?usp=drive_link)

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
