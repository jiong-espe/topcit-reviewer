// TOPCIT mock exam question bank. Every question is written from a topic recalled after the TOPCIT 2026 exam.
// Fields: id, d (domain), topic (the recalled topic), q (stem, HTML), type + type fields, pts, exp (HTML).
// Multi-part questions use parts:[...]; each part has its own type, pts and exp.
const N=(id,s,x,y,w,h,t)=>({id,s,x,y,w,h,t:t||""});
const E=(f,t,o)=>Object.assign({f,t},o||{});

const DOMAINS=[
 {k:"SD",m:"M1",name:"Software Development"},
 {k:"DM",m:"M2",name:"Data Management"},
 {k:"SA",m:"M3",name:"Systems Architecture & Information Security"},
 {k:"IB",m:"M4",name:"IT Business"}
];

const BANK=[
/* ================= M1 SOFTWARE DEVELOPMENT ================= */
{id:"SD01",d:"SD",t:"SD-FIB",type:"code",pts:15,lang:"Java",
 q:"Complete the Java class so that it compiles and <code>s.getName()</code> returns <code>\"Ana\"</code>.",
 code:`public class Student {
    private String name;
    private int yearLevel;

    public Student(String name, int yearLevel) {
        [[1]].name = name;
        this.yearLevel = yearLevel;
    }

    public [[2]] getName() {
        [[3]] name;
    }
}

Student s = [[4]] Student("Ana", 2);`,
 blanks:[["this"],["String"],["return"],["new"]],
 exp:"<b>this</b> tells the field <code>name</code> apart from the parameter <code>name</code>. The getter returns a <b>String</b>, so it needs <b>return</b>. Objects are created with <b>new</b>."},

{id:"SD02",d:"SD",t:"SD-FIB",type:"code",pts:15,lang:"Python",
 q:"The function should return the sum of the even numbers in a list. <code>sum_even([1, 2, 3, 4])</code> must return <code>6</code>. Fill in the blanks.",
 code:`def sum_even(nums):
    total = [[1]]
    for n [[2]] nums:
        if n [[3]] 2 == 0:
            total += n
    [[4]] total`,
 blanks:[["0"],["in"],["%"],["return"]],
 exp:"Start the total at <b>0</b>, loop with <b>for n in nums</b>, test evenness with the modulo operator <b>%</b> (remainder 0 means even), and <b>return</b> the total."},

{id:"SD03",d:"SD",t:"SD-FIB",type:"code",pts:20,lang:"Java",
 q:"This method does a binary search on a sorted array and returns the index of <code>key</code>, or <code>-1</code> if it is not there. Fill in the blanks.",
 code:`int binarySearch(int[] a, int key) {
    int low = 0, high = a.length - 1;
    while (low [[1]] high) {
        int mid = (low + high) / 2;
        if (a[mid] == key) return mid;
        else if (a[mid] < key) low = [[2]];
        else high = [[3]];
    }
    return [[4]];
}`,
 blanks:[["<="],["mid+1"],["mid-1"],["-1"]],
 exp:"Loop while <b>low &lt;= high</b> (with &lt; the last remaining element is never checked). If the middle value is too small, search the right half: <b>low = mid + 1</b>. If too big, the left half: <b>high = mid - 1</b>. Not found returns <b>-1</b>. Binary search runs in O(log n)."},

{id:"SD04",d:"SD",t:"SD-FUN",type:"code",pts:15,lang:"Java",
 q:"Complete the recursive method so that <code>factorial(5)</code> returns <code>120</code> and <code>factorial(0)</code> returns <code>1</code>.",
 code:`int factorial(int n) {
    if (n [[1]] 1) return [[2]];
    return n * factorial([[3]]);
}`,
 blanks:[["<=","<"],["1"],["n-1"]],
 exp:"The base case must stop the recursion for both 0 and 1, so <b>n &lt;= 1</b> returns <b>1</b>. (<code>n == 1</code> would recurse forever on 0.) Each call multiplies n by <b>factorial(n - 1)</b>."},

{id:"SD05",d:"SD",t:"SD-FUN",type:"code",pts:15,lang:"Java",
 q:"<code>Savings</code> is a kind of <code>Account</code> that earns interest. Fill in the blanks so the subclass reuses the parent constructor and replaces <code>interest()</code>.",
 code:`class Account {
    protected double balance;
    Account(double balance) { this.balance = balance; }
    double interest() { return 0; }
}

class Savings [[1]] Account {
    private double rate;
    Savings(double balance, double rate) {
        [[2]](balance);
        this.rate = rate;
    }
    [[3]]
    double interest() { return balance * rate; }
}`,
 blanks:[["extends"],["super"],["@Override"]],
 exp:"A subclass is declared with <b>extends</b>. <b>super(balance)</b> calls the parent constructor and must be the first statement. <b>@Override</b> marks a method that replaces the parent's version, so the compiler can catch a misspelled name."},

{id:"SD06",d:"SD",t:"SD-FUN",type:"mcq",pts:10,
 q:"What does this Java code print?<pre class='stem'>class A { A() { System.out.print(\"A\"); } }\nclass B extends A { B() { System.out.print(\"B\"); } }\nclass C extends B { C() { super(); System.out.print(\"C\"); } }\n\nnew C();</pre>",
 opts:["CBA","C","AC","ABC"],ans:3,
 exp:"Constructors chain upward before their own body runs. <code>new C()</code> calls B's constructor, which first calls A's. So A prints first, then B, then C: <b>ABC</b>. Even without <code>super()</code>, Java inserts it automatically."},

{id:"SD07",d:"SD",t:"SD-FUN",type:"write",pts:25,mono:true,
 q:"Write a Java class <code>Book</code> with two private fields, <code>title</code> (String) and <code>price</code> (double).<br>(a) Write a constructor that sets both fields.<br>(b) Write a second, overloaded constructor that takes only the title and sets the price to 0 <b>by calling the first constructor</b>.",
 model:`public class Book {
    private String title;
    private double price;

    public Book(String title, double price) {
        this.title = title;
        this.price = price;
    }

    public Book(String title) {
        this(title, 0);
    }
}`,
 rubric:[[5,"Both fields are declared private with the right types"],[5,"Constructor has the same name as the class and no return type"],[5,"Uses this.title = title and this.price = price"],[5,"A second constructor takes only the title (overloading)"],[5,"The second constructor calls this(title, 0) as its first statement"]],
 exp:"Constructor overloading means the same name with a different parameter list. Calling <code>this(...)</code> reuses the first constructor instead of repeating the assignments."},

{id:"SD08",d:"SD",t:"SD-FUN",type:"write",pts:25,mono:true,
 q:"Write a function <code>isPalindrome(s)</code> that returns <code>true</code> if the string reads the same forwards and backwards, ignoring upper and lower case. <code>isPalindrome(\"Level\")</code> returns true; <code>isPalindrome(\"SLU\")</code> returns false. Use Java or Python.",
 model:`// Java
static boolean isPalindrome(String s) {
    s = s.toLowerCase();
    int i = 0, j = s.length() - 1;
    while (i < j) {
        if (s.charAt(i) != s.charAt(j)) return false;
        i++;
        j--;
    }
    return true;
}

# Python
def is_palindrome(s):
    s = s.lower()
    return s == s[::-1]`,
 rubric:[[5,"Correct function header with one string parameter and a boolean result"],[5,"Converts to one case before comparing"],[10,"Compares characters from both ends, or compares the string with its reverse"],[5,"Returns true for an empty or one-letter string and false on the first mismatch"]],
 exp:"Two-pointer comparison runs in O(n) time and O(1) extra space; comparing with the reversed string is shorter but builds a copy."},

{id:"SD09",d:"SD",t:"SD-MET",type:"match",pts:20,
 q:"Match each project situation to the development methodology that fits it best.",
 items:[["A government payroll system. Requirements are fixed and signed at the start, and each phase must be documented and approved before the next begins.","Waterfall"],
  ["A large, high-cost defense system. Every cycle starts with a risk analysis and a prototype before the team commits more money.","Spiral"],
  ["Software for a medical device. Every development phase has a matching test phase, such as requirements paired with acceptance testing.","V-model"],
  ["The client can't describe what the screens should look like, so the team builds quick mock-ups to discover the requirements.","Prototyping"]],
 pool:["Waterfall","Spiral","V-model","Prototyping","Scrum","Big Bang"],
 exp:"<b>Waterfall</b>: stable requirements, sequential, document-driven. <b>Spiral</b>: risk-driven iterations for big, risky projects. <b>V-model</b>: verification and validation, each phase paired with a test level; common in safety-critical work. <b>Prototyping</b>: unclear requirements are found by building throwaway or evolving mock-ups."},

{id:"SD10",d:"SD",t:"SD-MET",type:"mcq",pts:10,
 q:"A start-up's requirements change every few weeks. The customer wants working features every two weeks and wants to reorder priorities at the start of each cycle. Which methodology fits best?",
 opts:["Waterfall","V-model","Scrum","Big Bang"],ans:2,
 exp:"<b>Scrum</b> works in short sprints (1 to 4 weeks), delivers a working increment each sprint, and lets the Product Owner reorder the product backlog before every sprint planning."},

{id:"SD11",d:"SD",t:"SD-MET",type:"mcq",pts:10,
 q:"A team adopts pair programming, writes tests before the code, integrates several times a day and releases small changes often. Which methodology are they following?",
 opts:["Extreme Programming (XP)","Waterfall","Spiral","Rational Unified Process"],ans:0,
 exp:"Pair programming, test-first development (TDD), continuous integration and small releases are core practices of <b>Extreme Programming</b>, an agile method."},

{id:"SD12",d:"SD",t:"SD-DS",type:"mcq",pts:10,
 q:"A text editor has an Undo button. The most recent change must be undone first, then the one before it. Which data structure fits?",
 opts:["Queue","Binary search tree","Hash table","Stack"],ans:3,
 exp:"Undo is last in, first out (LIFO): push each change, pop to undo. That is a <b>stack</b>. A queue is first in, first out."},

{id:"SD13",d:"SD",t:"SD-DS",type:"mcq",pts:10,
 q:"The lab's print server must print jobs in the exact order they arrive. Which data structure fits?",
 opts:["Queue","Stack","Binary tree","Graph"],ans:0,
 exp:"First come, first served is first in, first out (FIFO): enqueue at the rear, dequeue at the front. That is a <b>queue</b>."},

{id:"SD14",d:"SD",t:"SD-DS",type:"match",pts:20,
 q:"Match each situation to the data structure that fits it best.",
 items:[["Find a student's record by ID number instantly, out of 30,000 records","Hash table"],
  ["An emergency room treats the most urgent patient first, not the first to arrive","Priority queue (heap)"],
  ["A map app finds the shortest route between two places in Baguio","Graph"],
  ["Folders inside folders on a computer","Tree"]],
 pool:["Hash table","Priority queue (heap)","Graph","Tree","Stack","Array"],
 exp:"A <b>hash table</b> gives O(1) average lookup by key. A <b>heap</b> always gives the highest-priority item next. Roads and intersections are edges and vertices of a <b>graph</b> (shortest path: Dijkstra). A folder hierarchy has one parent per node: a <b>tree</b>."},

{id:"SD15",d:"SD",t:"SD-DS",type:"mcq",pts:10,
 q:"A music player moves to the next and the previous song, and users often insert or remove songs in the middle of the playlist. Which data structure fits best?",
 opts:["Array","Singly linked list","Doubly linked list","Stack"],ans:2,
 exp:"A <b>doubly linked list</b> keeps next and previous pointers, so moving both ways is O(1) and inserting or removing a node does not shift other elements. A singly linked list can't go back easily; an array must shift elements."},

{id:"SD16",d:"SD",t:"SD-UML",type:"dslots",pts:20,
 q:"This class diagram models a university. Name the relationship type shown by each numbered connector, based on its notation.",
 dia:{w:780,h:380,n:[
   N("p","cls",150,90,160,64,"Person {abstract}\n--\nname: String"),
   N("s","cls",150,300,160,64,"Student\n--\nstudentNo: String"),
   N("c","cls",470,300,160,64,"Course\n--\ncode: String"),
   N("d","cls",470,90,160,64,"Department\n--\nname: String"),
   N("u","cls",695,90,150,64,"University\n--\nname: String")],
  e:[E("s","p",{st:"inh",l:"{1}"}),E("u","d",{st:"comp",l:"{2}",lp:[590,36]}),E("d","c",{st:"agg",l:"{3}"}),E("s","c",{st:"line",l:"{4}",lp:[310,276],sl:"0..*",tl:"1..*"})]},
 slots:["Inheritance (generalization)","Composition","Aggregation","Association"],
 pool:["Inheritance (generalization)","Composition","Aggregation","Association","Dependency","Realization"],
 exp:"A hollow triangle pointing to the parent is <b>inheritance</b>. A filled diamond on the whole is <b>composition</b>: departments can't exist without their university. A hollow diamond is <b>aggregation</b>: courses can exist apart from a department. A plain line is an <b>association</b>, here with multiplicities: a student takes 1..* courses; a course has 0..* students."},

{id:"SD17",d:"SD",t:"SD-UML",type:"dslots",pts:20,
 q:"This use case diagram is for an online enrollment system. A student must log in every time they enroll. A scholarship discount is applied only sometimes while paying tuition. Fill in the blanks.",
 dia:{w:660,h:330,n:[
   N("sys","boundary",420,165,420,300,"Enrollment System"),
   N("a","actor",70,150,40,80,"Student"),
   N("lbl","txt",70,270,110,26,"{3}"),
   N("en","uc",320,95,150,52,"Enroll in course"),
   N("li","uc",530,95,110,52,"Log in"),
   N("pay","uc",320,235,150,52,"Pay tuition"),
   N("dis","uc",530,235,130,60,"Apply scholarship\ndiscount")],
  e:[E("a","en",{st:"line"}),E("a","pay",{st:"line"}),E("en","li",{st:"dash",l:"{1}",lp:[435,70]}),E("dis","pay",{st:"dash",l:"{2}",lp:[430,210]})]},
 slots:["«include»","«extend»","Actor"],
 pool:["«include»","«extend»","«generalize»","Actor","Use case","System boundary"],
 exp:"<b>«include»</b>: the base use case always uses the included one, and the arrow points to it (Enroll → Log in). <b>«extend»</b>: optional behaviour added only sometimes; the arrow points from the extension to the base (Apply discount → Pay tuition). The stick figure is an <b>actor</b>, someone or something outside the system."},

{id:"SD18",d:"SD",t:"SD-UML",type:"canvas",pts:40,kind:"class",
 q:"Draw a class diagram for this library system. A <b>Member</b> can borrow many <b>Books</b>; each borrowing is recorded as a <b>Loan</b> with a loan date and a due date. A Loan is for exactly one Member and one Book. <b>Member</b> and <b>Librarian</b> are both kinds of <b>Person</b>, which has a name. Show the attributes and the relationships with their multiplicities.",
 model:{w:700,h:400,n:[
   N("p","cls",350,60,170,64,"Person\n--\nname: String"),
   N("m","cls",170,200,170,64,"Member\n--\nmemberNo: String"),
   N("l","cls",530,200,170,64,"Librarian\n--\nemployeeNo: String"),
   N("lo","cls",170,340,180,72,"Loan\n--\nloanDate: Date\ndueDate: Date"),
   N("b","cls",520,340,170,72,"Book\n--\nisbn: String\ntitle: String")],
  e:[E("m","p",{st:"inh"}),E("l","p",{st:"inh"}),E("m","lo",{st:"line",sl:"1",tl:"0..*"}),E("lo","b",{st:"line",sl:"0..*",tl:"1"})]},
 rubric:[[8,"Five classes: Person, Member, Librarian, Loan, Book"],[8,"Each class has its attributes in a separate compartment (Loan has loanDate and dueDate)"],[8,"Member and Librarian inherit from Person with hollow-triangle arrows pointing to Person"],[8,"Loan is associated with Member and with Book"],[8,"Multiplicities: one Member has 0..* Loans, each Loan has exactly 1 Book (and 1 Member)"]],
 exp:"Loan is an association class turned into a full class because it has its own data (dates). Inheritance arrows point from child to parent. Putting the multiplicities on both ends shows that one member can have many loans but each loan belongs to one member."},

{id:"SD19",d:"SD",t:"SD-UML",type:"order",pts:15,
 q:"These are the messages in a sequence diagram for logging in to a student portal. Put them in order, from first to last.",
 items:["User → LoginPage: enter username and password","LoginPage → AuthController: validate(username, password)","AuthController → UserDB: findUser(username)","UserDB → AuthController: return user record","AuthController → LoginPage: login OK","LoginPage → User: show dashboard"],
 exp:"A sequence diagram reads top to bottom in time. The request travels inward (UI → controller → database) and the replies travel back out. Return messages are drawn as dashed arrows."},

/* ================= M2 DATA MANAGEMENT ================= */
{id:"DM01",d:"DM",t:"DM-IDX",type:"short",pts:15,
 q:"Write the SQL statement that creates an index named <code>idx_stud_last</code> on the <code>last_name</code> column of the <code>STUDENT</code> table.",
 blanks:[{label:"SQL",accept:["create index idx_stud_last on student(last_name)"],w:44,show:"CREATE INDEX idx_stud_last ON STUDENT (last_name);"}],
 exp:"Syntax: <code>CREATE INDEX index_name ON table_name (column);</code> SQL keywords and names are not case-sensitive here, and the semicolon is optional."},

{id:"DM02",d:"DM",t:"DM-IDX",type:"short",pts:15,
 q:"Students are usually searched by course and year level together, as in <code>WHERE course = 'BSIT' AND year_level = 3</code>. Write the statement that creates one composite index named <code>idx_course_year</code> on those two columns of <code>STUDENT</code>, in that order.",
 blanks:[{label:"SQL",accept:["create index idx_course_year on student(course,year_level)"],w:52,show:"CREATE INDEX idx_course_year ON STUDENT (course, year_level);"}],
 exp:"A composite index lists several columns in one index. Column order matters: this index also helps queries that filter on <code>course</code> alone, but not on <code>year_level</code> alone (leftmost-prefix rule)."},

{id:"DM03",d:"DM",t:"DM-IDX",type:"short",pts:15,
 q:"No two students may share an email address. Write the statement that creates a <b>unique</b> index named <code>uq_stud_email</code> on <code>STUDENT(email)</code>.",
 blanks:[{label:"SQL",accept:["create unique index uq_stud_email on student(email)"],w:48,show:"CREATE UNIQUE INDEX uq_stud_email ON STUDENT (email);"}],
 exp:"<code>CREATE UNIQUE INDEX</code> speeds up lookups and also rejects any INSERT or UPDATE that would create a duplicate email."},

{id:"DM04",d:"DM",t:"DM-IDX",type:"mcq",pts:10,
 q:"The registrar's system runs <code>SELECT * FROM student WHERE student_no = ?</code> thousands of times a day on 40,000 rows. Which column is the best candidate for an index?",
 opts:["gender (2 possible values)","is_active (true or false)","remarks (long text, rarely searched)","student_no (unique, used in WHERE constantly)"],ans:3,
 exp:"Indexes help most on columns that are <b>highly selective</b> (many distinct values) and often used in WHERE or JOIN. A column with two values narrows little, so the optimizer usually scans the table anyway."},

{id:"DM05",d:"DM",t:"DM-IDX",type:"mcq",pts:10,
 q:"There is an index on <code>last_name</code>, yet <code>SELECT * FROM student WHERE UPPER(last_name) = 'CRUZ'</code> does a full table scan. Why?",
 opts:["Applying a function to the indexed column stops the database from using the index","Indexes only work on numeric columns","UPPER() is not valid SQL","The index must be rebuilt after every SELECT"],ans:0,
 exp:"The index stores the original <code>last_name</code> values, not <code>UPPER(last_name)</code>, so the condition can't use it. Fixes: compare without the function, use a case-insensitive collation, or create a function-based index on <code>UPPER(last_name)</code>."},

{id:"DM06",d:"DM",t:"DM-QRY",type:"code",pts:15,lang:"SQL",
 q:"List each department with at least 5 employees, largest first. Fill in the three clauses.",
 code:`SELECT dept_id, COUNT(*) AS headcount
FROM employee
[[1]] dept_id
[[2]] COUNT(*) >= 5
[[3]] headcount DESC;`,
 blanks:[["group by"],["having"],["order by"]],
 exp:"<b>GROUP BY</b> makes one row per department. <b>HAVING</b> filters groups after aggregation (WHERE can't use COUNT). <b>ORDER BY ... DESC</b> sorts largest first."},

{id:"DM07",d:"DM",t:"DM-QRY",type:"write",pts:25,mono:true,
 q:"Tables: <code>STUDENT(student_id, first_name, last_name)</code> and <code>ENROLLMENT(student_id, course_code, sem)</code>. Write a query that lists the first and last names of all students enrolled in <code>'IT 311'</code>, sorted by last name.",
 model:`SELECT s.first_name, s.last_name
FROM student s
JOIN enrollment e ON s.student_id = e.student_id
WHERE e.course_code = 'IT 311'
ORDER BY s.last_name;`,
 rubric:[[5,"Selects first_name and last_name"],[10,"Joins STUDENT and ENROLLMENT on student_id (JOIN ... ON, or WHERE s.student_id = e.student_id)"],[5,"Filters course_code = 'IT 311'"],[5,"Sorts with ORDER BY last_name"]],
 exp:"An inner join keeps only students who have a matching enrollment row. A subquery (<code>WHERE student_id IN (SELECT student_id FROM enrollment WHERE course_code = 'IT 311')</code>) is also correct."},

{id:"DM08",d:"DM",t:"DM-QRY",type:"mcq",pts:10,
 q:"<div class='tbls'><table class='mini'><caption>STUDENT</caption><tr><th>student_id</th><th>name</th></tr><tr><td>1</td><td>Ana</td></tr><tr><td>2</td><td>Ben</td></tr><tr><td>3</td><td>Cris</td></tr><tr><td>4</td><td>Dana</td></tr></table><table class='mini'><caption>ENROLLMENT</caption><tr><th>student_id</th><th>course_code</th></tr><tr><td>1</td><td>IT 311</td></tr><tr><td>1</td><td>IT 312</td></tr><tr><td>2</td><td>IT 311</td></tr><tr><td>5</td><td>IT 313</td></tr></table></div>How many rows does this query return?<pre class='stem'>SELECT *\nFROM student s\nLEFT JOIN enrollment e ON s.student_id = e.student_id;</pre>",
 opts:["3","4","5","6"],ans:2,
 exp:"A LEFT JOIN keeps every STUDENT row. Ana matches 2 rows, Ben 1, and Cris and Dana have no match but still appear once each with NULLs: 2 + 1 + 1 + 1 = <b>5</b>. The enrollment for student 5 is dropped because there is no student 5."},

{id:"DM09",d:"DM",t:"DM-QRY",type:"short",pts:15,
 q:"<div class='tbls'><table class='mini'><caption>ENROLLMENT</caption><tr><th>student_id</th><th>course_code</th></tr><tr><td>1</td><td>IT 311</td></tr><tr><td>1</td><td>IT 312</td></tr><tr><td>2</td><td>IT 311</td></tr><tr><td>5</td><td>IT 313</td></tr></table></div>What number does this query return?<pre class='stem'>SELECT COUNT(DISTINCT student_id) FROM enrollment;</pre>",
 blanks:[{label:"Result",accept:["3"],w:8,num:true}],
 exp:"The distinct student_id values are 1, 2 and 5, so the count is <b>3</b>. <code>COUNT(*)</code> would return 4."},

{id:"DM10",d:"DM",t:"DM-QRY",type:"code",pts:15,lang:"SQL",
 q:"List employees in departments 10 or 20 who earn more than the company-wide average salary. Fill in the subquery and the operator.",
 code:`SELECT name, salary
FROM employee
WHERE salary > ([[1]])
  AND dept_id [[2]] (10, 20);`,
 blanks:[["select avg(salary) from employee"],["in"]],
 w:[34,4],
 exp:"A scalar subquery <code>SELECT AVG(salary) FROM employee</code> returns one value to compare against. <b>IN (10, 20)</b> is shorthand for <code>dept_id = 10 OR dept_id = 20</code>."},

{id:"DM11",d:"DM",t:"DM-QRY",type:"order",pts:15,
 q:"A SELECT statement is written in one order but processed in another. Put the clauses in the order the database <b>logically processes</b> them.",
 items:["FROM","WHERE","GROUP BY","HAVING","SELECT","ORDER BY"],
 exp:"FROM (and JOINs) builds the rows, WHERE filters rows, GROUP BY forms groups, HAVING filters groups, SELECT computes the output columns, and ORDER BY sorts last. That is why a column alias from SELECT can be used in ORDER BY but not in WHERE."},

{id:"DM12",d:"DM",t:"DM-SCH",type:"code",pts:20,lang:"SQL",
 q:"Complete the table definition. A grade must be between 1.00 and 5.00. A student can enroll in a course only once. When a student is deleted, their enrollments must be deleted too.",
 code:`CREATE TABLE enrollment (
    student_id   INT          NOT NULL,
    course_code  VARCHAR(10)  NOT NULL,
    grade        DECIMAL(3,2) [[1]] (grade BETWEEN 1.00 AND 5.00),
    [[2]] (student_id, course_code),
    FOREIGN KEY (student_id) [[3]] student(student_id)
        ON DELETE [[4]]
);`,
 blanks:[["check"],["primary key"],["references"],["cascade"]],
 exp:"<b>CHECK</b> limits values. A composite <b>PRIMARY KEY</b> on (student_id, course_code) blocks duplicate enrollments. <b>REFERENCES</b> names the parent table. <b>ON DELETE CASCADE</b> removes child rows when the parent row is deleted."},

{id:"DM13",d:"DM",t:"DM-SCH",type:"write",pts:25,mono:true,
 q:"Each customer can place many orders; each order belongs to exactly one customer. CUSTOMER has an id, a name and an email that must be unique. ORDERS has an id, an order date and a total that cannot be negative. Write the two <code>CREATE TABLE</code> statements.",
 model:`CREATE TABLE customer (
    customer_id  INT PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    email        VARCHAR(120) UNIQUE
);

CREATE TABLE orders (
    order_id     INT PRIMARY KEY,
    order_date   DATE NOT NULL,
    total        DECIMAL(10,2) CHECK (total >= 0),
    customer_id  INT NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customer(customer_id)
);`,
 rubric:[[5,"Both tables have a primary key"],[5,"email is UNIQUE"],[5,"total has CHECK (total >= 0)"],[5,"ORDERS has a customer_id column (the foreign key goes on the 'many' side)"],[5,"FOREIGN KEY ... REFERENCES customer(customer_id), with sensible data types"]],
 exp:"In a 1:N relationship the foreign key always goes in the table on the 'many' side (ORDERS). NOT NULL on customer_id enforces 'exactly one customer'."},

{id:"DM14",d:"DM",t:"DM-SCH",type:"mcq",pts:10,
 q:"A student takes many courses, and a course has many students. How should this relationship be built in a relational schema?",
 opts:["Put a course_code column in STUDENT","Put a student_id column in COURSE","Store a comma-separated list of course codes in STUDENT","Create a third table, ENROLLMENT, with foreign keys to both, and a composite primary key"],ans:3,
 exp:"A many-to-many (M:N) relationship needs a <b>junction (associative) table</b>. Its primary key is usually the pair of foreign keys. A comma-separated list breaks First Normal Form (atomic values)."},

{id:"DM15",d:"DM",t:"DM-SCH",type:"mcq",pts:10,
 q:"<code>ENROLLMENT(student_id, course_code, student_name, grade)</code> has the primary key (student_id, course_code). <code>student_name</code> depends only on <code>student_id</code>. Which normal form does this table violate?",
 opts:["First Normal Form: it has repeating groups","Second Normal Form: it has a partial dependency","Third Normal Form: it has a transitive dependency","None: the table is fully normalized"],ans:1,
 exp:"A non-key column that depends on only <b>part</b> of a composite key is a partial dependency, which breaks <b>2NF</b>. Fix: move student_name to STUDENT. (A transitive dependency, non-key → non-key, breaks 3NF.)"},

{id:"DM16",d:"DM",t:"DM-SCH",type:"match",pts:20,
 q:"Match each rule to the constraint that enforces it.",
 items:[["The column must always have a value","NOT NULL"],["No two rows may have the same value, but the column is not the main identifier","UNIQUE"],["The value must satisfy a condition, such as age >= 16","CHECK"],["A value is filled in automatically when none is given","DEFAULT"],["The value must already exist in another table","FOREIGN KEY"]],
 pool:["NOT NULL","UNIQUE","CHECK","DEFAULT","FOREIGN KEY","PRIMARY KEY","INDEX"],
 exp:"PRIMARY KEY combines NOT NULL and UNIQUE and marks the main identifier. An INDEX is for speed, not a rule (unless it is a unique index)."},

{id:"DM17",d:"DM",t:"DM-KEY",type:"match",pts:20,
 q:"Match each description to the type of key.",
 items:[["Any set of columns that uniquely identifies a row, even with extra, unneeded columns","Super key"],["A minimal super key; a table can have several","Candidate key"],["The candidate key chosen as the table's main identifier","Primary key"],["A candidate key that was not chosen as the primary key","Alternate key"],["A key made of two or more columns","Composite key"],["A column that refers to the primary key of another table","Foreign key"]],
 pool:["Super key","Candidate key","Primary key","Alternate key","Composite key","Foreign key","Public key","Private key"],
 exp:"Every candidate key is a super key with nothing extra in it. One candidate becomes the <b>primary key</b>; the rest are <b>alternate keys</b>. Public and private keys belong to cryptography, not database design."},

{id:"DM18",d:"DM",t:"DM-KEY",type:"mcq",pts:10,
 q:"<code>STUDENT(student_id, email, lrn, last_name, course)</code>. Every student has a unique student_id, a unique email and a unique Learner Reference Number (lrn). Many students share a last name or a course. Which option lists <b>all</b> the candidate keys?",
 opts:["{student_id}","{email, course}","{student_id, last_name}","{student_id, email, lrn}"],ans:3,
 exp:"Each of student_id, email and lrn identifies a student on its own and is minimal, so all three are <b>candidate keys</b>. {student_id, last_name} is a super key but not minimal."},

{id:"DM19",d:"DM",t:"DM-KEY",type:"dslots",pts:20,
 q:"Mark the keys in this entity-relationship diagram. Each student has a unique email that is not the primary key.",
 dia:{w:700,h:260,n:[
   N("s","ent",110,130,180,124,"STUDENT\n--\n{1} student_id\nname\n{4} email"),
   N("e","ent",360,130,190,124,"ENROLLMENT\n--\n{2} student_id\n{2b} course_code\ngrade"),
   N("c","ent",600,130,170,124,"COURSE\n--\n{3} course_code\ntitle\nunits")],
  e:[E("s","e",{st:"line",sl:"1",tl:"0..*"}),E("c","e",{st:"line",sl:"1",tl:"0..*"})]},
 slotIds:["1","2","2b","3","4"],
 slots:["PK","PK, FK","PK, FK","PK","AK"],
 pool:["PK","FK","PK, FK","AK"],
 exp:"STUDENT.student_id and COURSE.course_code are primary keys. In ENROLLMENT, each of the two columns is <b>part of the composite primary key and also a foreign key</b> to its parent. email is a candidate key that wasn't chosen: an <b>alternate key (AK)</b>."},

/* ================= M3 SYSTEMS ARCHITECTURE & INFORMATION SECURITY ================= */
{id:"SA01",d:"SA",t:"SA-ARC",type:"canvas",pts:40,kind:"activity",
 q:"Draw a UML activity diagram for borrowing a laptop from the IT office. The student fills in a request form. The staff checks if a laptop is available. If one is available, the staff records the loan; then, <b>at the same time</b>, the system emails a receipt and updates the inventory, and after both are done the laptop is released. If none is available, the staff adds the student to a waitlist. Both paths end the activity.",
 model:{w:620,h:640,n:[
   N("st","start",250,26,24,24),
   N("a1","act",250,84,180,40,"Fill in request form"),
   N("a2","act",250,152,200,40,"Check laptop availability"),
   N("d","dec",250,222,40,40),
   N("a3","act",140,296,150,40,"Record the loan"),
   N("w","act",460,296,190,40,"Add student to waitlist"),
   N("f","bar",140,356,240,8),
   N("r","act",75,416,120,40,"Email receipt"),
   N("i","act",215,416,140,40,"Update inventory"),
   N("j","bar",140,476,240,8),
   N("a4","act",140,530,150,40,"Release laptop"),
   N("m","dec",250,570,30,30),
   N("en","end",250,616,26,26)],
  e:[E("st","a1"),E("a1","a2"),E("a2","d"),E("d","a3",{via:[[140,222]],l:"[available]",lp:[185,206]}),E("d","w",{via:[[460,222]],l:"[not available]",lp:[375,206]}),E("a3","f"),E("f","r",{from:[-65,4],to:[0,-20]}),E("f","i",{from:[75,4],to:[0,-20]}),E("r","j",{from:[0,20],to:[-65,-4]}),E("i","j",{from:[0,20],to:[75,-4]}),E("j","a4"),E("a4","m",{via:[[140,570]]}),E("w","m",{via:[[460,570]]}),E("m","en")]},
 rubric:[[6,"Starts with an initial node (filled circle) and ends with a final node (bullseye)"],[8,"Actions in order: fill in form → check availability"],[8,"A decision diamond with guards [available] and [not available]"],[10,"A fork bar splits into 'email receipt' and 'update inventory', and a join bar waits for both before 'release laptop'"],[8,"The waitlist path and the release path both reach the end (merge or two final nodes)"]],
 exp:"Decisions use guard conditions in square brackets on the outgoing arrows. Parallel work is shown with a <b>fork</b> (one arrow in, several out) and a <b>join</b> (several in, one out, waits for all). Swimlanes for Student, Staff and System are a good extra but not required."},

{id:"SA02",d:"SA",t:"SA-ARC",
 q:"This activity diagram shows an online payment. Answer both parts.",
 dia:{w:560,h:560,n:[
   N("st","start",270,26,22,22),
   N("a1","act",270,84,180,40,"Enter card details"),
   N("d","dec",270,160,42,42),
   N("a2","act",150,240,180,40,"{1}"),
   N("a3","act",410,240,180,40,"{2}"),
   N("f","bar",150,310,220,8),
   N("r","act",80,380,130,40,"Send receipt"),
   N("o","act",230,380,150,40,"Update order status"),
   N("j","bar",150,450,220,8),
   N("en","end",150,510,26,26)],
  e:[E("st","a1"),E("a1","d"),E("d","a2",{via:[[150,160]],l:"{3}",lp:[175,128]}),E("d","a3",{via:[[410,160]],l:"{4}",lp:[375,128]}),E("a3","a1",{via:[[530,240],[530,84]]}),E("a2","f"),E("f","r",{from:[-70,4],to:[0,-20]}),E("f","o",{from:[80,4],to:[0,-20]}),E("r","j",{from:[0,20],to:[-70,-4]}),E("o","j",{from:[0,20],to:[80,-4]}),E("j","en")]},
 parts:[
  {type:"dslots",pts:20,q:"Fill in the two actions and the two guard conditions.",
   slots:["Process payment","Show error message","[valid]","[invalid]"],
   pool:["Process payment","Show error message","[valid]","[invalid]","Cancel order","[timeout]"],
   exp:"After a <b>[valid]</b> card the payment is processed and the flow continues to the fork. An <b>[invalid]</b> card shows an error and loops back to 'Enter card details'."},
  {type:"mcq",pts:10,q:"What do the two thick black bars mean?",
   opts:["The first is a fork: 'Send receipt' and 'Update order status' run in parallel. The second is a join: the flow continues only after both finish.","Both are decision nodes that choose one path.","They mark the start and end of a loop.","They show that the actions run on two different servers."],ans:0,
   exp:"A <b>fork</b> splits one flow into concurrent flows; a <b>join</b> synchronizes them. Decisions and merges are diamonds, not bars."}]},

{id:"SA03",d:"SA",t:"SA-ARC",type:"dslots",pts:20,
 q:"This UML deployment diagram shows a three-tier student portal. Name the tier under each numbered node, and the protocol a browser should use to reach the web server securely.",
  dia:{w:780,h:290,n:[
   N("b","srv",90,130,150,74,"«device»\nStudent laptop\nweb browser"),
   N("w","srv",290,130,150,74,"«node»\nWeb server\nNginx"),
   N("a","srv",490,130,160,74,"«node»\nApplication server\nJava / Spring"),
   N("db","srv",690,130,140,74,"«node»\nDatabase server\nPostgreSQL"),
   N("t1","txt",90,240,150,28,"{1}"),N("t2","txt",490,240,150,28,"{2}"),N("t3","txt",690,240,140,28,"{3}")],
  e:[E("b","w",{st:"line",l:"{4}",lp:[190,64]}),E("w","a",{st:"line",l:"REST",lp:[390,64]}),E("a","db",{st:"line",l:"SQL",lp:[590,64]})]},
 slots:["Presentation tier","Application tier","Data tier","HTTPS"],
 pool:["Presentation tier","Application tier","Data tier","Network tier","HTTPS","FTP","SMTP"],
 exp:"Three-tier architecture separates the <b>presentation</b> tier (user interface in the browser), the <b>application</b> (business logic) tier and the <b>data</b> tier (database). Each can be scaled or replaced on its own. <b>HTTPS</b> is HTTP over TLS, encrypting traffic between browser and server."},

{id:"SA04",d:"SA",t:"SA-ARC",type:"match",pts:20,
 q:"Match each need to the UML diagram that shows it best.",
 items:[["Show which physical servers each part of the software runs on","Deployment diagram"],["Show the order of messages between objects in one login scenario","Sequence diagram"],["Show every state of an order, from Created to Delivered, and the events that change it","State machine diagram"],["Show a business workflow with decisions and parallel steps","Activity diagram"],["Show what the system offers each type of user","Use case diagram"]],
 pool:["Deployment diagram","Sequence diagram","State machine diagram","Activity diagram","Use case diagram","Class diagram","Component diagram"],
 exp:"Structure diagrams (class, component, deployment) show what the system is made of; behaviour diagrams (use case, activity, state machine, sequence) show what it does over time."},

{id:"SA05",d:"SA",t:"SA-FLW",type:"dslots",pts:20,
 q:"This flowchart logs a user in and locks the account after <b>3 failed attempts</b>. Fill in the blanks.",
 dia:{w:620,h:560,n:[
   N("s","term",200,30,110,36,"Start"),
   N("p1","rect",200,96,200,40,"{1}"),
   N("in","io",200,166,240,44,"Input username, password"),
   N("d1","dec",200,256,210,76,"{2}"),
   N("ok","rect",200,360,170,40,"Open dashboard"),
   N("inc","rect",450,256,200,40,"{3}"),
   N("d2","dec",450,360,190,76,"{4}"),
   N("lk","rect",450,450,160,40,"Lock account"),
   N("e","term",200,520,110,36,"End")],
  e:[E("s","p1"),E("p1","in"),E("in","d1"),E("d1","ok",{l:"Yes"}),E("d1","inc",{l:"No"}),E("inc","d2"),E("d2","lk",{l:"Yes"}),E("d2","in",{via:[[595,360],[595,166]],l:"No",lp:[570,346]}),E("ok","e"),E("lk","e",{via:[[450,520]]})]},
 slots:["attempts = 0","Credentials correct?","attempts = attempts + 1","attempts = 3?"],
 pool:["attempts = 0","Credentials correct?","attempts = attempts + 1","attempts = 3?","attempts = attempts - 1","attempts > 3?","Print password"],
 exp:"The counter starts at 0 before the loop. Each wrong login adds 1, then checks <b>attempts = 3?</b>. With <code>attempts &gt; 3?</code> the user would get a fourth try."},

{id:"SA06",d:"SA",t:"SA-FLW",type:"dslots",pts:20,
 q:"This flowchart reads three quiz scores and prints Passed if the average is 75 <b>or higher</b>. Fill in the blanks.",
 dia:{w:540,h:470,n:[
   N("s","term",270,30,110,36,"Start"),
   N("in","io",270,96,210,44,"Input q1, q2, q3"),
   N("c","rect",270,166,250,40,"{1}"),
   N("d","dec",270,250,200,76,"{2}"),
   N("y","io",110,340,180,44,"{3}"),
   N("n","io",430,340,180,44,"{4}"),
   N("e","term",270,430,110,36,"End")],
  e:[E("s","in"),E("in","c"),E("c","d"),E("d","y",{via:[[110,250]],l:"Yes",lp:[150,234]}),E("d","n",{via:[[430,250]],l:"No",lp:[390,234]}),E("y","e",{via:[[110,430]]}),E("n","e",{via:[[430,430]]})]},
 slots:["avg = (q1 + q2 + q3) / 3","avg >= 75?","Print \"Passed\"","Print \"Failed\""],
 pool:["avg = (q1 + q2 + q3) / 3","avg = q1 + q2 + q3 / 3","avg >= 75?","avg > 75?","Print \"Passed\"","Print \"Failed\""],
 exp:"Without parentheses, division happens before addition, so <code>q1 + q2 + q3 / 3</code> divides only q3. Since 75 itself passes, the test is <b>&gt;= 75</b>. The Yes branch prints Passed."},

{id:"SA07",d:"SA",t:"SA-FLW",type:"match",pts:20,
 q:"Match each flowchart symbol to its meaning.",
 items:[["{icon:term} Oval / rounded box","Terminal (start or end)"],["{icon:rect} Rectangle","Process"],["{icon:dec} Diamond","Decision"],["{icon:io} Parallelogram","Input / output"],["{icon:pre} Rectangle with double sides","Predefined process (subroutine)"]],
 pool:["Terminal (start or end)","Process","Decision","Input / output","Predefined process (subroutine)","Connector","Document"],
 exp:"These five symbols cover most exam flowcharts. A small circle is an on-page connector; a box with a wavy bottom is a document."},

{id:"SA08",d:"SA",t:"SA-FLW",type:"mcq",pts:10,
 q:"What does this flowchart print?",
 dia:{w:520,h:440,n:[
   N("s","term",200,30,110,36,"Start"),
   N("i","rect",200,96,170,40,"n = 1, s = 0"),
   N("d","dec",200,180,170,72,"n <= 4 ?"),
   N("a","rect",200,270,160,40,"s = s + n"),
   N("b","rect",200,340,160,40,"n = n + 2"),
   N("p","io",420,270,140,44,"Print s"),
   N("e","term",420,350,110,36,"End")],
  e:[E("s","i"),E("i","d"),E("d","a",{l:"Yes"}),E("a","b"),E("b","d",{via:[[60,340],[60,180]]}),E("d","p",{via:[[420,180]],l:"No",lp:[330,164]}),E("p","e")]},
 opts:["4","9","10","6"],ans:0,
 exp:"n = 1: s = 1, n = 3. n = 3: s = 4, n = 5. Now n &lt;= 4 is false, so it prints <b>4</b>. Only the odd numbers 1 and 3 are added because n grows by 2."},

{id:"SA09",d:"SA",t:"SA-AUTH",type:"write",pts:25,
 q:"What is <b>possession-based authentication</b>? Give two examples and one weakness. (Descriptive)",
 model:"Possession-based authentication checks <b>something the user has</b>: a physical or digital object that only the real user should hold. Examples: a one-time password (OTP) sent by SMS or shown in an authenticator app on the user's phone, a hardware security key or token (such as a YubiKey or a bank token), a smart card or RFID ID card, or a digital certificate stored on a device. Weakness: the object can be lost, stolen or cloned, and SMS codes can be intercepted through SIM swapping, so it is best combined with another factor.",
 rubric:[[8,"Defines it as 'something you have'"],[10,"Gives two valid examples (OTP device or app, security key or token, smart card, certificate)"],[7,"Gives a real weakness (loss or theft, cloning, SIM swap, needs the device on hand)"]],
 exp:"The three classic authentication factors are knowledge (something you know), possession (something you have) and inherence (something you are)."},

{id:"SA10",d:"SA",t:"SA-AUTH",type:"write",pts:25,
 q:"What is <b>knowledge-based authentication</b>? Give two examples and explain one weakness. (Descriptive)",
 model:"Knowledge-based authentication checks <b>something the user knows</b>: a secret that only the real user should remember. Examples: a password or passphrase, a PIN, answers to security questions (static KBA), or questions generated from the user's records such as 'Which of these addresses have you lived at?' (dynamic KBA). Weakness: secrets can be guessed, phished, leaked in data breaches, reused across sites or found on social media (pet's name, mother's maiden name), so it should be combined with another factor.",
 rubric:[[8,"Defines it as 'something you know'"],[10,"Gives two valid examples (password, PIN, security question, pattern)"],[7,"Gives a real weakness (guessing, phishing, reuse, answers found online)"]],
 exp:"Static KBA uses questions set up in advance; dynamic KBA generates questions from records at login time."},

{id:"SA11",d:"SA",t:"SA-AUTH",type:"match",pts:20,
 q:"Match each login method to its authentication factor.",
 items:[["A 6-digit code from an authenticator app on your phone","Possession"],["Your fingerprint on the laptop's reader","Inherence"],["A 4-digit PIN at the ATM","Knowledge"],["Tapping your school RFID ID card at the gate","Possession"],["Answering 'What was your first pet's name?'","Knowledge"],["Face recognition on a phone","Inherence"]],
 pool:["Knowledge","Possession","Inherence","Location"],
 exp:"Knowledge = something you know; possession = something you have; inherence = something you are (biometrics). Location ('somewhere you are') is sometimes added as a fourth factor."},

{id:"SA12",d:"SA",t:"SA-AUTH",type:"mcq",pts:10,
 q:"A portal asks for a password, then asks a security question. Is this multi-factor authentication?",
 opts:["Yes, because there are two separate steps","No, because MFA must always use biometrics","Yes, because security questions count as a possession factor","No, because both are knowledge factors, so it is still single-factor"],ans:3,
 exp:"MFA needs factors from <b>different categories</b>. Two things you know are still one factor. Password plus an OTP from your phone would be real two-factor authentication."},

{id:"SA13",d:"SA",t:"SA-ZIG",type:"write",pts:25,
 q:"A campus wants battery-powered sensors in 300 classrooms that report every minute whether the room is occupied. The sensors must run for years without changing batteries, and some rooms are far from any access point. Why is <b>Zigbee</b> the best fit for this system? (Descriptive)",
 model:"Zigbee (built on IEEE 802.15.4) is designed for low-power, low-data-rate sensor networks. (1) <b>Very low power</b>: devices sleep most of the time, so battery sensors can last years, unlike Wi-Fi. (2) <b>Mesh networking</b>: routers relay messages for each other, so far rooms reach the coordinator through neighbouring nodes, and the mesh re-routes if one node fails. (3) <b>Scale</b>: one network can hold thousands of nodes (addresses for over 65,000), enough for 300 rooms. (4) <b>Enough bandwidth</b>: up to 250 kbps is far more than a small occupied/not-occupied message needs. (5) Low cost and widely supported in building automation. Bluetooth Low Energy has lower range and smaller networks, and Wi-Fi uses too much power for battery sensors.",
 rubric:[[7,"Low power consumption: years on battery"],[7,"Mesh networking extends range and self-heals"],[5,"Supports many nodes"],[3,"Low data rate is enough for small sensor messages"],[3,"Compares fairly with Wi-Fi or Bluetooth"]],
 exp:"Key Zigbee figures: IEEE 802.15.4, 2.4 GHz worldwide, up to 250 kbps, mesh topology with coordinator, routers and end devices."},

{id:"SA14",d:"SA",t:"SA-ZIG",type:"match",pts:20,
 q:"Match each IoT situation to the wireless technology that fits it best.",
 items:[["Smart lights and door sensors in a building, battery-powered, in a self-healing mesh","Zigbee"],["A fitness band that syncs with your phone","Bluetooth Low Energy"],["Soil sensors on a farm, kilometres apart, sending tiny readings a few times a day","LoRaWAN"],["Tapping a phone to pay at a terminal","NFC"],["A CCTV camera streaming HD video to a server","Wi-Fi"]],
 pool:["Zigbee","Bluetooth Low Energy","LoRaWAN","NFC","Wi-Fi","Ethernet"],
 exp:"Range and data rate decide it: NFC works at about 4 cm, BLE at tens of metres, Zigbee tens of metres per hop but meshed, LoRaWAN several kilometres at very low data rates, and Wi-Fi gives the bandwidth video needs."},

{id:"SA15",d:"SA",t:"SA-KEY",type:"mcq",pts:10,
 q:"Alice wants to send Bob a message that <b>only Bob</b> can read, using asymmetric encryption. Which key does Alice encrypt with?",
 opts:["Alice's private key","Alice's public key","Bob's public key","Bob's private key"],ans:2,
 exp:"Encrypt with the <b>receiver's public key</b>; only the receiver's private key can decrypt it. Alice never has Bob's private key."},

{id:"SA16",d:"SA",t:"SA-KEY",type:"mcq",pts:10,
 q:"Bob wants to prove that a document really came from him and wasn't changed. How does a digital signature work?",
 opts:["Bob encrypts the whole document with Alice's public key","Bob sends his private key along with the document","Bob signs with his public key; Alice verifies with her private key","Bob signs a hash of the document with his private key; anyone verifies it with Bob's public key"],ans:3,
 exp:"Signing uses the <b>sender's private key</b> on a hash of the message; verification uses the <b>sender's public key</b>. It gives authenticity, integrity and non-repudiation, but not confidentiality."},

{id:"SA17",d:"SA",t:"SA-KEY",type:"match",pts:20,
 q:"Match each term to its description.",
 items:[["One shared secret key both encrypts and decrypts, such as AES","Symmetric encryption"],["A key pair: one public, one private, such as RSA","Asymmetric encryption"],["A one-way function that gives a fixed-size fingerprint, such as SHA-256","Hash function"],["A file from a certificate authority that binds a public key to an identity","Digital certificate"]],
 pool:["Symmetric encryption","Asymmetric encryption","Hash function","Digital certificate","Firewall","Salt"],
 exp:"Real systems combine them: TLS uses asymmetric keys and certificates to agree on a symmetric session key, then encrypts the traffic symmetrically because it is much faster."},

{id:"SA18",d:"SA",t:"SA-KEY",type:"short",pts:15,
 q:"Ten employees must each be able to talk privately with every other employee. How many keys are needed in total?",
 blanks:[{label:"With symmetric encryption (one secret key per pair)",accept:["45"],w:6,num:true},{label:"With asymmetric encryption (one key pair per person, count every key)",accept:["20"],w:6,num:true}],
 exp:"Symmetric: one key per pair of people, n(n − 1) / 2 = 10 × 9 / 2 = <b>45</b>. Asymmetric: each person has a public and a private key, 2n = <b>20</b>. This is why asymmetric cryptography scales better for key distribution."},

{id:"SA19",d:"SA",t:"SA-AUTH",type:"write",pts:25,
 q:"The student portal currently uses only a password. Propose a multi-factor login for it. Name the two factors you would use, give a concrete method for each, and explain why your design is stronger. (Descriptive)",
 model:"Factor 1, <b>knowledge</b>: the existing password, with a minimum length and checks against leaked-password lists. Factor 2, <b>possession</b>: a time-based one-time password (TOTP) from an authenticator app on the student's phone, or a push approval; SMS codes as a fallback only. It is stronger because an attacker who phishes or guesses the password still needs the student's phone, and the code changes every 30 seconds so a stolen code soon expires. Add rate limiting and let students mark trusted devices so the second step is not needed on every login.",
 rubric:[[8,"Uses two factors from different categories"],[8,"Gives a concrete method for each (password + TOTP app, security key, biometric)"],[9,"Explains why it resists stolen or guessed passwords"]],
 exp:"Choosing two methods from the <b>same</b> factor (password + security question) would not count as MFA."},

/* ================= M4 IT BUSINESS ================= */
{id:"IB01",d:"IB",t:"IB-RSK",type:"mcq",pts:10,
 q:"A company buys insurance against damage to its data center. Which type of risk control (risk response) is this?",
 opts:["Risk avoidance","Risk mitigation","Risk transfer","Risk acceptance"],ans:2,
 exp:"Insurance moves the financial impact to a third party (the insurer): <b>risk transfer</b>. The risk itself still exists; the company just doesn't bear the cost alone."},

{id:"IB02",d:"IB",t:"IB-RSK",type:"match",pts:20,
 q:"Match each action to the risk response it represents.",
 items:[["Drop the risky payment feature from the project so the threat can't happen","Avoid"],["Add a backup server so an outage is less likely and does less damage","Mitigate"],["Hire a contractor on a fixed-price contract so cost overruns are theirs","Transfer"],["Do nothing now, but set aside a contingency reserve","Accept"],["The risk is outside the project's authority, so it is referred to the program sponsor","Escalate"]],
 pool:["Avoid","Mitigate","Transfer","Accept","Escalate","Exploit","Share","Enhance"],
 exp:"Responses to threats: avoid, mitigate, transfer, accept, escalate. Exploit, share and enhance are responses to <b>opportunities</b> (positive risks); accept and escalate apply to both."},

{id:"IB03",d:"IB",t:"IB-RSK",type:"mcq",pts:10,
 q:"A small software firm can't deliver a large government contract alone, so it forms a joint venture with a bigger firm and splits the profit. Which risk response is this?",
 opts:["Share","Exploit","Transfer","Mitigate"],ans:0,
 exp:"The contract is an opportunity (a positive risk). Partnering so someone better able to capture it shares the benefit is <b>share</b>. Exploit means making sure the opportunity definitely happens; transfer and mitigate are for threats."},

{id:"IB04",d:"IB",t:"IB-SLA",type:"mcq",pts:10,
 q:"A company and its cloud provider sign a contract that sets 99.9% monthly uptime, a 1-hour response time for critical incidents, and service credits if those are missed. What is this agreement called?",
 opts:["Non-disclosure agreement (NDA)","End-user license agreement (EULA)","Memorandum of understanding (MOU)","Service level agreement (SLA)"],ans:3,
 exp:"An <b>SLA</b> defines the agreed level of service between a provider and its customer: measurable targets (SLOs), how they are measured, and penalties or credits if they are missed."},

{id:"IB05",d:"IB",t:"IB-SLA",type:"short",pts:15,
 q:"The SLA promises <b>99.9%</b> uptime per 30-day month. What is the most downtime allowed in a month, in minutes?",
 blanks:[{label:"Minutes",accept:["43.2"],w:8,num:true}],
 exp:"30 days × 24 h × 60 min = 43,200 minutes. 0.1% of 43,200 = <b>43.2 minutes</b>. At 99.99% it would be only about 4.3 minutes."},

{id:"IB06",d:"IB",t:"IB-SLA",type:"mcq",pts:10,
 q:"In ITIL, the campus IT service desk and the internal network team agree on how fast the network team will fix problems so the service desk can meet its SLA with students. What is this internal agreement called?",
 opts:["Service level agreement (SLA)","Operational level agreement (OLA)","Underpinning contract (UC)","Service catalogue"],ans:1,
 exp:"An <b>OLA</b> is between internal teams of the same organization and supports the SLA. A UC is the same idea with an external supplier. The SLA is with the customer."},

{id:"IB07",d:"IB",t:"IB-SWOT",type:"mcq",pts:10,
 q:"An online store's customers complain that its delivery service is slow and unreliable. Where does this fall in a SWOT analysis?",
 opts:["Strength","Weakness","Opportunity","Threat"],ans:1,
 exp:"Poor delivery is an <b>internal</b> problem the company controls, so it is a <b>weakness</b>. Strengths and weaknesses are internal; opportunities and threats come from outside."},

{id:"IB08",d:"IB",t:"IB-SWOT",type:"match",pts:20,
 q:"A Baguio coffee shop is building an ordering app. Sort each item into SWOT.",
 items:[["Its baristas are well known and loyal customers follow them","Strength"],["It still records orders on paper","Weakness"],["Tourist arrivals in Baguio are rising","Opportunity"],["A large chain is opening a branch on the same street","Threat"],["The government offers grants for small businesses that go digital","Opportunity"]],
 pool:["Strength","Weakness","Opportunity","Threat"],
 exp:"Ask two questions: is it inside or outside the company, and does it help or hurt? Inside + helps = Strength, inside + hurts = Weakness, outside + helps = Opportunity, outside + hurts = Threat."},

{id:"IB09",d:"IB",t:"IB-SWOT",type:"mcq",pts:10,
 q:"In a TOWS matrix, the coffee shop uses its loyal customer base (a strength) to apply for the digitalization grant (an opportunity). What kind of strategy is this?",
 opts:["SO strategy","WO strategy","ST strategy","WT strategy"],ans:0,
 exp:"<b>SO</b> strategies use strengths to seize opportunities. WO overcomes weaknesses using opportunities, ST uses strengths to counter threats, and WT reduces weaknesses to avoid threats."},

{id:"IB10",d:"IB",t:"IB-CLD",type:"mcq",pts:10,
 q:"The school uses Google Workspace: everyone opens Gmail and Docs in a browser, and Google manages everything behind them. Which cloud service model is this?",
 opts:["IaaS","PaaS","SaaS","On-premises"],ans:2,
 exp:"In <b>Software as a Service</b> the provider runs the whole application; users only use it. Microsoft 365, Zoom and Canva are also SaaS."},

{id:"IB11",d:"IB",t:"IB-CLD",type:"match",pts:20,
 q:"Match each situation to its cloud service model.",
 items:[["The capstone team rents virtual machines on Amazon EC2 and installs its own OS updates, database and web server","IaaS"],["The team uploads its code to Google App Engine; the provider handles the servers, OS and runtime","PaaS"],["The org uses Microsoft 365 for email and documents","SaaS"],["A startup rents raw storage and virtual networks to build its own data center in the cloud","IaaS"]],
 pool:["IaaS","PaaS","SaaS"],
 exp:"IaaS gives infrastructure (VMs, storage, networks) and you manage from the OS up. PaaS gives a platform to deploy code; you manage only the application and data. SaaS gives finished software."},

{id:"IB12",d:"IB",t:"IB-CLD",type:"mcq",pts:10,
 q:"Under the shared responsibility model, who installs operating-system security patches on a virtual machine rented as <b>IaaS</b>?",
 opts:["The cloud provider","The internet service provider","Nobody; VMs don't need patches","The customer"],ans:3,
 exp:"In IaaS the provider secures the physical hardware, network and virtualization layer; the <b>customer</b> manages the OS, middleware, applications and data. In PaaS the provider takes over the OS and runtime."},

{id:"IB13",d:"IB",t:"IB-WBS",type:"dslots",pts:20,
 q:"This is part of the work breakdown structure for a campus event app. Name each level, and give the WBS code for the ticketing module.",
 dia:{w:780,h:320,n:[
   N("r","rect",440,50,220,40,"1.0 Campus Event App"),
   N("p","rect",200,150,140,40,"1.1 Planning"),
   N("d","rect",360,150,140,40,"1.2 Design"),
   N("v","rect",520,150,150,40,"1.3 Development"),
   N("t","rect",690,150,140,40,"1.4 Testing"),
   N("l","rect",460,260,160,40,"1.3.1 Login module"),
   N("k","rect",660,260,220,40,"{4} Ticketing module"),
   N("L1","txt",62,50,116,28,"{1}"),N("L2","txt",62,150,116,28,"{2}"),N("L3","txt",62,260,116,28,"{3}")],
  e:[E("r","p",{st:"line",orth:1}),E("r","d",{st:"line",orth:1}),E("r","v",{st:"line",orth:1}),E("r","t",{st:"line",orth:1}),E("v","l",{st:"line",orth:1}),E("v","k",{st:"line",orth:1})]},
 slots:["Project","Deliverable","Work package","1.3.2"],
 pool:["Project","Deliverable","Work package","Activity","Milestone","1.3.2","1.4.1","2.3"],
 exp:"The top is the whole <b>project</b>; it is broken down into major <b>deliverables</b> (or phases), and the lowest level is the <b>work package</b>, which can be estimated, scheduled and assigned. The second child of 1.3 is <b>1.3.2</b>. Activities are not in the WBS; they come from decomposing work packages when building the schedule."},

{id:"IB14",d:"IB",t:"IB-WBS",type:"match",pts:20,
 q:"Match each WBS term to its meaning.",
 items:[["The lowest level of the WBS, where cost and time are estimated and work is assigned","Work package"],["A document that describes each WBS element: its scope, owner, deliverables and acceptance criteria","WBS dictionary"],["The WBS must include 100% of the project's work, and nothing outside its scope","100% rule"],["Splitting deliverables into smaller, more manageable parts","Decomposition"],["The approved scope statement, WBS and WBS dictionary together","Scope baseline"]],
 pool:["Work package","WBS dictionary","100% rule","Decomposition","Scope baseline","Gantt chart","Critical path"],
 exp:"These come from PMBOK's Create WBS process. The scope baseline is what changes to scope are measured against."},

{id:"IB15",d:"IB",t:"IB-WBS",type:"mcq",pts:10,
 q:"A project manager adds up the children of '1.3 Development' and finds they cover only 80% of the development work. Which WBS principle is broken?",
 opts:["The 100% rule","The 8/80 rule","The critical path rule","Rolling-wave planning"],ans:0,
 exp:"The <b>100% rule</b>: the children of each element must add up to exactly all of the parent's work, no more and no less. (The 8/80 rule is a guideline for work package size: 8 to 80 hours.)"},

{id:"IB16",d:"IB",t:"IB-NET",
 q:"This activity-on-node network diagram shows a small IT project. Durations are in days. Answer all three parts.",
 dia:{w:700,h:280,n:[
   N("A","rect",70,140,100,50,"A\n3 days"),N("B","rect",240,70,100,50,"B\n4 days"),N("C","rect",240,210,100,50,"C\n2 days"),
   N("D","rect",420,70,100,50,"D\n5 days"),N("E","rect",420,210,100,50,"E\n3 days"),N("F","rect",610,140,100,50,"F\n2 days")],
  e:[E("A","B"),E("A","C"),E("B","D"),E("C","E"),E("D","F"),E("E","F")]},
 parts:[
  {type:"short",pts:15,q:"What is the shortest possible project duration?",blanks:[{label:"Days",accept:["14"],w:6,num:true}],
   exp:"Path A-B-D-F = 3 + 4 + 5 + 2 = 14 days. Path A-C-E-F = 3 + 2 + 3 + 2 = 10 days. The project can't finish before the longest path: <b>14 days</b>."},
  {type:"mcq",pts:10,q:"Which is the critical path?",opts:["A-C-E-F","A-B-D-F","A-B-E-F","A-D-F"],ans:1,
   exp:"The <b>critical path</b> is the longest path through the network, with zero float: A-B-D-F."},
  {type:"short",pts:15,q:"How many days of total float does activity C have?",blanks:[{label:"Days",accept:["4"],w:6,num:true}],
   exp:"C: earliest start 3, earliest finish 5. Working backward from 14: F must start by 12, so E must finish by 12 and start by 9; C must finish by 9, so its latest start is 7. Float = 7 − 3 = <b>4 days</b> (the same as 14 − 10)."}]},

{id:"IB17",d:"IB",t:"IB-NET",type:"mcq",pts:10,
 q:"In this network (critical path A-B-D-F, 14 days), activity D is delayed by 2 days and activity E is delayed by 2 days. What is the new project duration?",
 opts:["14 days","16 days","18 days","12 days"],ans:1,
 exp:"D is on the critical path, so its 2-day delay pushes the project to 16 days. E has 4 days of float, so its 2-day delay is absorbed (A-C-E-F becomes 12 days). New duration: <b>16 days</b>."},

{id:"IB18",d:"IB",t:"IB-NET",type:"short",pts:15,
 q:"A task's three-point estimates are: optimistic 4 days, most likely 6 days, pessimistic 14 days. What is its PERT expected duration?",
 blanks:[{label:"Days",accept:["7"],w:6,num:true}],
 exp:"PERT (beta) estimate = (O + 4M + P) / 6 = (4 + 24 + 14) / 6 = 42 / 6 = <b>7 days</b>. A simple triangular average would be (4 + 6 + 14) / 3 = 8."}
];
