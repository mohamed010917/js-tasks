-- Create data base 
CREATE DATABASE compny ;
-- add employ table
CREATE TABLE Employee(
	Fname varChar(255) not null,
    Lname varChar(255) not null,
	SSN int(20) UNIQUE not null,
    BDATE date not null,
    Addresss varChar(255) not null,
    Sex ENUM('m' , 'f') not null,
    Salary FLOAT not null,
    Superssn int(20) ,
    Dno int(20) ,
    FOREIGN KEY (Superssn) REFERENCES Employee(SSN)   
);

-- create Department Table

CREATE TABLE Department(
    
    Dname varChar(255) not null,
    -- DNum varChar(255) not null , error when i create project table
    DNum INT(20) not Null ,
    MGRSSN int(20) not null,
    MGRStart Date ,
     FOREIGN KEY (MGRSSN) REFERENCES Employee(SSN) 

);

-- create Project table
CREATE TABLE Project(
    Pname varChar(255) not null ,
    Pnumber  int(20) not null ,
    Plocation  varChar(255) PRIMARY ,
    City  varChar(255) ,
    Dnum int(20) not null  ,
    FOREIGN KEY (Dnum) REFERENCES Department(DNum) 
);
--#1822 - Failed to add the foreign key constraint. Missing index for
--  constraint 'Project_ibfk_1' in the referenced table 'Department'

-- fixed the error
ALTER TABLE Department ADD PRIMARY key( DNum); 

-- Works_for


CREATE TABLE Works_for(
	ESSN  int(20) not null ,
    Pno int(20) not null ,
    Hours int(20) DEFAULT 0 ,
     FOREIGN KEY (ESSN) REFERENCES Employee(SSN) ,
     FOREIGN KEY (Pno) REFERENCES Project(Pnumber)     
);

--Dependent table
CREATE TABLE Dependent(
	ESSN int(20) not null ,
    Dependent_name varChar(255) not null ,
    Sex ENUM('f' , 'm') ,
    Bdate date ,
    FOREIGN KEY (ESSN) REFERENCES Employee(SSN) 
)

-- add dno foring key to employ
ALTER TABLE Employee ADD CONSTRAINT emp_fk FOREIGN KEY (Dno) REFERENCES Department(DNum); 





----------------------------------------------


INSERT INTO Employee
(Fname , Lname , SSN ,BDATE , Addresss , Sex ,Salary ,Superssn , Dno)
VALUES ('mohamed' , 'ahmed' , 123 , Now() , 'kfs' , 'm' , 20000 , null , null ); 

-- add department
INSERT INTO Department (Dname, DNum,MGRSSN, MGRStart)
 VALUES ('DEPT IT', 10,123, '2006-11-01'); 

 -- add another Employ

 INSERT INTO Employee 
 (Fname , Lname , SSN ,BDATE , Addresss , Sex ,Salary ,Superssn , Dno)
  VALUES ('ali' , 'ahmed' , 125 , Now() , 'kfs' , 'm' , 20000 , 123 , 10 ); 


  -- noha
INSERT INTO Department
(Dname, DNum, MGRSSN, MGRStart) VALUES ('new IT', 100, 123, '2025-12-02');
INSERT INTO Employee 
(Fname, Lname, SSN, BDATE, Addresss, Sex, Salary, Superssn, Dno) 
VALUES ('Noha', 'Mohamed', 968574, '1980-01-15', 'Cairo', 'F', 30000, 123, 10); 

-- 4
UPDATE Employee set dno = 100 ;
UPDATE Department set MGRSSN=968574 where DNum = 100; 
UPDATE Department set MGRSSN=125 where DNum = 10; 
UPDATE Employee set Superssn = 126 , Dno=10 where SSN = 125; 




-- طرد السيد كمال محمد بديله اؤل مؤظف اضيف عندي
 UPDATE Employee set Superssn = 125 where Superssn = 123 ;
 UPDATE Department set MGRSSN=125 , MGRStart=now() where MGRStart = 123 ;
 UPDATE `Employee` SET `Superssn` = NULL WHERE `Employee`.`SSN` = 125; -- using gui
 DELETE FROM Dependent WHERE ESSN = 123 ;
 DELETE from Employee WHERE SSN = 123 ;



 -- update my salery
 UPDATE Employee SET Salary = Salary * 1.2 WHERE SSN = 126; 
 -- 2400 -> 2880



 -- ------------------------
 SELECT * FROM `Employee` WHERE 1 -- عر جميع بيانات المؤظفين
 SELECT Fname , Lname , Salary , Dno FROM `Employee` WHERE 1; 



 --
 SELECT Project.Pname , Project.Plocation , Department.Dname FROM Project
  INNER JOIN Department on Department.DNum = Project.Dnum; 


--4
SELECT CONCAT(Fname, ' ', Lname) AS FullName, (Salary * 12 * 0.1) AS `ANNUAL COMM` FROM Employee; 
--5
SELECT SSN, CONCAT(Fname, ' ', Lname) AS FullName FROM Employee WHERE Salary > 1000; 
--6
SELECT SSN, CONCAT(Fname, ' ', Lname) AS FullName FROM Employee WHERE (Salary * 12) > 10000; 
--7

SELECT Fname, Lname, Salary FROM Employee WHERE Sex = 'F'; 
--8

SELECT DNum, Dname FROM Department WHERE MGRSSN = 125;

--9
SELECT Pnumber, Pname, Plocation FROM Project WHERE Dnum = 10; 







-- Lab Two ;




-- 1
SELECT d1.dnumber, d1.dname, e.SSN, e.FNAME
FROM DEPARTMENT d1
    INNER JOIN EMPLOYEE e on d1.MGRSSN = e.SSN;




-- 2
SELECT d.Dname , p.Pname from DEPARTMENT d INNER JOIN PROJECT p on d.DNUMBER = p.Dnum; 




--3
SELECT * , e.FNAME FROM DEPENDENT LEFT JOIN EMPLOYEE e on e.SSN = DEPENDENT.ESSN; 




--4 
SELECT * from EMPLOYEE WHERE ssn in( SELECT DISTINCT MGRSSN FROM DEPARTMENT ); 




-- 5 
SELECT PNUMBER , PNAME , PLOCATION FROM `PROJECT` WHERE City = "cairo" OR City = "elx"; 




--6
SELECT * FROM `PROJECT` WHERE PNAME LIKE 'A%'; 


---7

SELECT * from EMPLOYEE where DNO = 30 AND SALARY BETWEEN 1000 AND 2000; 


--8

-- SELECT FNAME from EMPLOYEE
-- INNER JOIN WORKS_ON on EMPLOYEE.SSN = WORKS_ON.ESSN
-- WHERE EMPLOYEE.dno = 10 and WORKS_ON.HOURS > 10 AND WORKS_ON.PNO IN (
-- SELECT pno from WORKS_ON WHERE Pname = "AL Rabwah" 
-- ); Error   Unknown column 'Pname' in 'where clause'

SELECT EMPLOYEE.FNAME FROM EMPLOYEE 
INNER JOIN WORKS_ON ON EMPLOYEE.SSN = WORKS_ON.ESSN 
INNER JOIN PROJECT ON WORKS_ON.PNO = PROJECT.PNUMBER 
WHERE EMPLOYEE.DNO = 10 AND WORKS_ON.HOURS >= 10 
AND PROJECT.PNAME = 'AL Rabwah'; 




--9
SELECT FNAME FROM EMPLOYEE WHERE SUPERSSN in
 ( SELECT ssn from EMPLOYEE WHERE FNAME = "Kamel" and LNAME = "Mohamed" ); 


--another slotion

 SELECT e1.FNAME FROM EMPLOYEE e1 INNER JOIN EMPLOYEE e2 on e1.SUPERSSN = e2.SSN 
 WHERE e2.FNAME = "Kamel" and e2.LNAME = "Mohamed"; 



 ---10 
 SELECT PROJECT.Pname , PROJECT.PNUMBER , SUM(WORKS_ON.HOURS) 
 from PROJECT LEFT JOIN WORKS_ON 
 on PROJECT.PNUMBER = WORKS_ON.PNO GROUP by PROJECT.PNUMBER; 





 --11
 SELECT EMPLOYEE.FNAME from WORKS_ON INNER JOIN EMPLOYEE 
 on WORKS_ON.ESSN = EMPLOYEE.SSN ORDER BY EMPLOYEE.FNAME; 





 --12
 SELECT * FROM DEPARTMENT INNER JOIN
  (SELECT SSN, DNO FROM EMPLOYEE ORDER BY SSN ASC LIMIT 1) e 
 on DEPARTMENT.DNUMBER = e.dno; 

 

 --13
 SELECT * from EMPLOYEE INNER JOIN WORKS_ON on WORKS_ON.ESSN = EMPLOYEE.SSN 
 INNER JOIN PROJECT on PROJECT.PNUMBER = WORKS_ON.PNO; 