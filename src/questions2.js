// Mind-map branch questions and essays. `br` names the branch of the topic each question grows from.
BANK.push(
/* ================= M1 SOFTWARE DEVELOPMENT ================= */
{id:"SD20",d:"SD",t:"SD-FIB",br:"Exception handling",type:"code",pts:10,lang:"Java",
 q:"The program reads a number and prints 100 divided by it. Fill in the blanks so bad input and zero are handled, and <code>\"Done\"</code> always prints.",
 code:`try {
    int x = Integer.parseInt(input);
    System.out.println(100 / x);
} [[1]] (NumberFormatException e) {
    System.out.println("Not a number");
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
} [[2]] {
    System.out.println("Done");
}`,
 blanks:[["catch"],["finally"]],
 exp:"Each handler starts with <b>catch</b> and the exception type it handles. A <b>finally</b> block runs whether or not an exception was thrown, which makes it the place for clean-up such as closing files."},

{id:"SD21",d:"SD",t:"SD-FIB",br:"Big-O",type:"mcq",pts:10,
 q:"What is the time complexity of this code as n grows?<pre class='stem'>int count = 0;\nfor (int i = 0; i < n; i++)\n    for (int j = 0; j < n; j++)\n        count++;</pre>",
 opts:["O(n)","O(n log n)","O(n²)","O(2ⁿ)"],ans:2,
 exp:"The inner loop runs n times for each of the n outer iterations: n × n = <b>O(n²)</b>. Doubling n makes the work four times larger."},

{id:"SD22",d:"SD",t:"SD-FIB",br:"Arrays & strings",type:"short",pts:10,
 q:"What does this Python code print?<pre class='stem'>s = \"TOPCIT\"\nprint(s[::-1][1:4])</pre>",
 blanks:[{label:"Output",accept:["ICP"],w:10}],
 exp:"<code>s[::-1]</code> reverses the string: <code>TICPOT</code>. Slicing <code>[1:4]</code> takes indexes 1, 2 and 3: <b>ICP</b>. The end index of a slice is not included."},

{id:"SD23",d:"SD",t:"SD-FIB",br:"Recursion",type:"mcq",pts:10,
 q:"What does <code>f(472)</code> return?<pre class='stem'>int f(int n) {\n    if (n == 0) return 0;\n    return n % 10 + f(n / 10);\n}</pre>",
 opts:["472","274","13","7"],ans:2,
 exp:"Each call adds the last digit (<code>n % 10</code>) and recurses on the rest (<code>n / 10</code>): 2 + 7 + 4 + 0 = <b>13</b>. The function sums the digits; <code>n == 0</code> is the base case."},

{id:"SD24",d:"SD",t:"SD-FUN",br:"OOP pillars",type:"match",pts:20,
 q:"Match each description to the object-oriented concept.",
 items:[["Same method name with different parameter lists in one class","Overloading"],["A subclass replaces an inherited method with the same signature","Overriding"],["Fields are private and reached only through getters and setters","Encapsulation"],["One variable of type Shape calls draw() and gets circle or square behaviour at runtime","Polymorphism"],["Exposing only what a class does, hiding how it does it","Abstraction"]],
 pool:["Overloading","Overriding","Encapsulation","Polymorphism","Abstraction","Inheritance"],
 exp:"Overloading is resolved at compile time from the parameters; overriding is resolved at runtime from the actual object, which is what makes polymorphism work."},

{id:"SD25",d:"SD",t:"SD-FUN",br:"Interface vs abstract class",type:"mcq",pts:10,
 q:"A payment module supports Card, GCash and Cash. Every type must have its own <code>pay()</code>, and all of them share the same <code>logReceipt()</code> code and a <code>receiptNo</code> field. Which design fits best?",
 opts:["An interface holding only constants","Three unrelated classes that each copy logReceipt()","A final class Payment that the others cannot extend","An abstract class Payment with a concrete logReceipt(), the receiptNo field and an abstract pay()"],ans:3,
 exp:"An <b>abstract class</b> can hold shared state (fields) and shared code while forcing subclasses to implement <code>pay()</code>. An interface defines a contract but cannot hold instance fields; copying code breaks reuse."},

{id:"SD26",d:"SD",t:"SD-FUN",br:"Static members",type:"mcq",pts:10,
 q:"What does the last line print?<pre class='stem'>class Counter {\n    static int count = 0;\n    Counter() { count++; }\n}\nnew Counter(); new Counter(); new Counter();\nSystem.out.println(Counter.count);</pre>",
 opts:["0","1","3","A compile error"],ans:2,
 exp:"A <b>static</b> field belongs to the class, so all three objects share one <code>count</code>. Each constructor call adds 1: <b>3</b>. An instance field would give each object its own count of 1."},

{id:"SD27",d:"SD",t:"SD-MET",br:"Scrum roles & events",type:"match",pts:20,
 q:"Match each description to the Scrum role or event.",
 items:[["Owns and orders the product backlog","Product Owner"],["Coaches the team on Scrum and removes impediments","Scrum Master"],["A 15-minute meeting to plan the next 24 hours of work","Daily Scrum"],["The team demonstrates the increment to stakeholders","Sprint Review"],["The team inspects how it worked and plans improvements","Sprint Retrospective"]],
 pool:["Product Owner","Scrum Master","Project Manager","Daily Scrum","Sprint Planning","Sprint Review","Sprint Retrospective"],
 exp:"Scrum has no Project Manager role. Sprint Planning happens at the start of the sprint; Review (the product) and Retrospective (the process) happen at the end."},

{id:"SD28",d:"SD",t:"SD-MET",br:"XP and Kanban",type:"mcq",pts:10,
 q:"The IT help desk team handles a steady stream of requests of very different sizes. They don't want fixed-length iterations; they want to see all work on a board and cap how many items are in progress at once. Which approach fits?",
 opts:["Scrum","Kanban","Waterfall","Spiral"],ans:1,
 exp:"<b>Kanban</b> visualizes work on a board, limits work in progress (WIP) per column and focuses on continuous flow, with no sprints. Scrum needs fixed sprints and a planned sprint backlog."},

{id:"SD29",d:"SD",t:"SD-MET",br:"DevOps & CI/CD",type:"mcq",pts:10,
 q:"Every time a developer pushes code, a server automatically builds it and runs all tests; if they pass, the build is deployed to a staging server automatically. What is this practice called?",
 opts:["Code freeze","Pair programming","Big Bang integration","Continuous integration and continuous delivery (CI/CD)"],ans:3,
 exp:"<b>Continuous integration</b> merges and tests every change automatically; <b>continuous delivery</b> keeps the software always ready to release, deploying passing builds automatically. Together they are the core of DevOps."},

{id:"SD30",d:"SD",t:"SD-MET",br:"Functional vs non-functional requirements",type:"match",pts:20,
 q:"Classify each requirement for a student portal.",
 items:[["Students can download their grade report as a PDF","Functional"],["Pages load in under 2 seconds with 1,000 users online","Non-functional"],["The portal is available 99.5% of the time","Non-functional"],["The registrar can approve or reject an enrollment","Functional"],["Passwords are stored as salted hashes","Non-functional"]],
 pool:["Functional","Non-functional"],
 exp:"Functional requirements say <b>what</b> the system does (features). Non-functional requirements say <b>how well</b>: performance, availability, security, usability."},

{id:"SD31",d:"SD",t:"SD-DS",br:"Hashing & collisions",type:"mcq",pts:10,
 q:"Two student IDs hash to the same bucket of a hash table. The table stores both by keeping a linked list in that bucket. What is this technique called?",
 opts:["Linear probing","Binary search","Separate chaining","Rehashing into a stack"],ans:2,
 exp:"<b>Separate chaining</b> keeps a list per bucket. The alternative, <b>open addressing</b> (such as linear probing), stores the item in another empty slot of the table itself."},

{id:"SD32",d:"SD",t:"SD-DS",br:"BST, heap & traversals",type:"mcq",pts:10,
 q:"This binary search tree was built by inserting 50, 30, 70, 20, 40, 60, 80. What is its <b>pre-order</b> traversal?",
 dia:{w:520,h:250,n:[N("a","uc",260,40,48,40,"50"),N("b","uc",140,120,48,40,"30"),N("c","uc",380,120,48,40,"70"),N("d","uc",80,205,48,40,"20"),N("e","uc",200,205,48,40,"40"),N("f","uc",320,205,48,40,"60"),N("g","uc",440,205,48,40,"80")],
  e:[E("a","b",{st:"line"}),E("a","c",{st:"line"}),E("b","d",{st:"line"}),E("b","e",{st:"line"}),E("c","f",{st:"line"}),E("c","g",{st:"line"})]},
 opts:["20 30 40 50 60 70 80","50 30 20 40 70 60 80","20 40 30 60 80 70 50","50 30 70 20 40 60 80"],ans:1,
 exp:"Pre-order visits root, then left subtree, then right subtree: <b>50 30 20 40 70 60 80</b>. Option 1 is in-order (sorted), option 3 is post-order, option 4 is level order (BFS)."},

{id:"SD33",d:"SD",t:"SD-DS",br:"Graphs: BFS / DFS",type:"mcq",pts:10,
 q:"A social app wants the <b>fewest number of hops</b> between two users (friends, friends of friends, and so on). All connections count the same. Which algorithm fits?",
 opts:["Depth-first search","Bubble sort","Breadth-first search","Binary search"],ans:2,
 exp:"<b>BFS</b> explores level by level, so the first time it reaches the target it has used the fewest edges. DFS may find a long path first. With weighted edges you would use Dijkstra's algorithm."},

{id:"SD34",d:"SD",t:"SD-DS",br:"Sorting & searching",type:"match",pts:20,
 q:"Match each operation to its time complexity.",
 items:[["Merge sort, worst case","O(n log n)"],["Bubble sort, worst case","O(n²)"],["Binary search on a sorted array","O(log n)"],["Linear search","O(n)"],["Reading an array element by index","O(1)"]],
 pool:["O(1)","O(log n)","O(n)","O(n log n)","O(n²)","O(2ⁿ)"],
 exp:"Binary search halves the range each step (log n). Merge sort splits in halves (log n levels) and merges n items per level. Bubble sort compares pairs in nested loops."},

{id:"SD35",d:"SD",t:"SD-UML",br:"Design patterns",type:"match",pts:20,
 q:"Match each situation to the design pattern it calls for.",
 items:[["Only one configuration manager object may ever exist","Singleton"],["When a grade is posted, the mobile app, email and SMS services are all notified","Observer"],["Code calls PaymentFactory.create(\"gcash\") without naming the concrete class","Factory Method"],["The app separates data, screens and input handling","MVC"]],
 pool:["Singleton","Observer","Factory Method","MVC","Adapter","Decorator"],
 exp:"Singleton limits a class to one instance; Observer lets subscribers react to changes; Factory hides which class is created; MVC separates model, view and controller. Adapter converts interfaces; Decorator adds behaviour by wrapping."},

{id:"SD36",d:"SD",t:"SD-UML",br:"Cohesion & coupling",type:"mcq",pts:10,
 q:"Which combination describes a well-designed module?",
 opts:["High cohesion, low coupling","Low cohesion, high coupling","High cohesion, high coupling","Low cohesion, low coupling"],ans:0,
 exp:"<b>High cohesion</b>: everything in the module serves one purpose. <b>Low coupling</b>: it depends little on other modules, so changes don't ripple. Together they make code easier to change and test."},

{id:"SD37",d:"SD",t:"SD-UML",br:"SOLID",type:"match",pts:20,
 q:"Match each statement to the SOLID principle.",
 items:[["A class should have only one reason to change","Single responsibility"],["Add new behaviour by extending, without editing tested code","Open/closed"],["A subclass must work anywhere its parent class is expected","Liskov substitution"],["Don't force classes to implement methods they don't use","Interface segregation"],["High-level code depends on abstractions, not concrete classes","Dependency inversion"]],
 pool:["Single responsibility","Open/closed","Liskov substitution","Interface segregation","Dependency inversion","Don't repeat yourself"],
 exp:"SOLID is five object-oriented design principles by Robert C. Martin. DRY is a good rule but not one of the five."},

{id:"SD38",d:"SD",t:"SD-UML",br:"Sequence & state machine diagrams",type:"dslots",pts:20,
 q:"This UML state machine shows the life of an online order. Fill in the two missing states and the missing event.",
 dia:{w:780,h:290,n:[
   N("s","start",40,80,22,22),
   N("cr","act",160,80,130,44,"Created"),
   N("pd","act",380,80,140,44,"{1}"),
   N("sh","act",600,80,140,44,"{2}"),
   N("dl","act",600,225,140,44,"Delivered"),
   N("en","end",740,225,26,26),
   N("cn","act",160,225,130,44,"Cancelled")],
  e:[E("s","cr"),E("cr","pd",{l:"pay"}),E("pd","sh",{l:"ship"}),E("sh","dl",{l:"confirm receipt",lp:[680,152]}),E("dl","en"),E("cr","cn",{l:"{3}",lp:[160,152]}),E("pd","cn",{l:"cancel / refund",lp:[300,165]})]},
 slots:["Paid","Shipped","cancel"],
 pool:["Paid","Shipped","Delivered","Returned","cancel","ship"],
 exp:"States are rounded boxes; arrows are labelled with the <b>event</b> that triggers the change. The order goes Created → <b>Paid</b> (on pay) → <b>Shipped</b> (on ship) → Delivered. From Created a <b>cancel</b> event leads to Cancelled; after payment, cancelling also refunds."},

{id:"SD39",d:"SD",t:"SD-TST",br:"Test levels",type:"match",pts:20,
 q:"Match each activity to the test level or type.",
 items:[["Test one method alone, replacing its database with a fake","Unit testing"],["Check that the enrollment module and the payment module work together","Integration testing"],["Test the whole system against the requirements in a production-like setup","System testing"],["Registrar staff confirm the system meets their needs before go-live","User acceptance testing"],["Re-run old tests after a bug fix to make sure nothing else broke","Regression testing"]],
 pool:["Unit testing","Integration testing","System testing","User acceptance testing","Regression testing","Load testing"],
 exp:"The levels go from small to large: unit → integration → system → acceptance. Regression testing can happen at any level after a change."},

{id:"SD40",d:"SD",t:"SD-TST",br:"Black-box vs white-box",type:"mcq",pts:10,
 q:"A tester writes test cases only from the requirements document, without looking at the source code. What kind of testing is this?",
 opts:["White-box testing","Statement coverage testing","Black-box testing","Unit testing by the developer"],ans:2,
 exp:"<b>Black-box</b> testing treats the system as a box whose inside you can't see: tests come from inputs and expected outputs. White-box testing designs tests from the code's structure."},

{id:"SD41",d:"SD",t:"SD-TST",br:"Boundary values & partitions",type:"mcq",pts:10,
 q:"A field accepts ages from 18 to 60, inclusive. Which set of test values follows <b>boundary value analysis</b>?",
 opts:["20, 30, 40, 50","17, 18, 60, 61","0, 100, −1, 1000","18, 39, 60"],ans:1,
 exp:"Bugs cluster at the edges, so test just below, on, and just above each boundary: <b>17, 18, 60, 61</b> (some versions also add 19 and 59). Equivalence partitioning would pick one value per class: below, inside, above."},

{id:"SD42",d:"SD",t:"SD-TST",br:"Coverage",type:"mcq",pts:10,
 q:"A test suite makes every <code>if</code> condition in the code evaluate to both true and false at least once. Which coverage does it achieve?",
 opts:["Statement coverage only","Branch (decision) coverage","Requirements coverage","Path coverage of every possible path"],ans:1,
 exp:"<b>Branch coverage</b> requires both outcomes of every decision. Statement coverage only needs each line to run once. Full path coverage (every combination of branches) is usually impossible in practice."},

{id:"SD43",d:"SD",t:"SD-TST",br:"Verification vs validation",type:"mcq",pts:10,
 q:"Before any code is written, the team reviews the design document to check that it matches the requirements specification. Is this verification or validation?",
 opts:["Verification: are we building the product right?","Validation: are we building the right product?","Neither; reviews are not testing","Acceptance testing"],ans:0,
 exp:"<b>Verification</b> checks work products against their specifications (reviews, inspections). <b>Validation</b> checks the product against what the users actually need, usually by running it."},

{id:"SD44",d:"SD",t:"SD-MET",br:"Essay",type:"essay",pts:50,words:[250,400],
 q:"<b>Essay.</b> The university registrar wants to replace paper enrollment forms with an online enrollment system within one semester. Only some requirements are known, and the registrar wants to see working screens early. Write an essay that (1) recommends a development methodology and defends it against at least one alternative, (2) describes how the team and iterations would be organized, (3) explains how changing requirements would be handled, and (4) describes how the system would be tested before go-live.",
 model:"<p>I would use <b>Scrum</b>. The requirements are only partly known and the registrar wants to see working screens early, which is exactly what an iterative, incremental method is for. Waterfall would force us to sign off all requirements first and show nothing until the end of the semester, so any misunderstanding would be found too late to fix.</p><p>The registrar's office would name a <b>Product Owner</b> who orders the product backlog: student login, course selection, schedule conflict checks, assessment of fees, payment and registrar approval. A team of five to seven developers and a <b>Scrum Master</b> would work in two-week sprints. Each sprint starts with sprint planning, has a 15-minute daily scrum, and ends with a <b>sprint review</b>, where registrar staff use the new screens, and a retrospective.</p><p>New or changed requirements go into the backlog as user stories with acceptance criteria. The Product Owner re-orders the backlog before each sprint, so changes are welcome but never disrupt the sprint in progress. Non-functional requirements, such as handling enrollment-day traffic, are written down early because they shape the architecture.</p><p>Testing happens every sprint: developers write <b>unit tests</b>, a CI pipeline runs them with <b>integration tests</b> on every commit, and the team runs <b>system tests</b>, including a load test, before release. Finally, registrar staff and a group of students do <b>user acceptance testing</b> on a staging copy. Regression tests run after every fix. This way the registrar gets a usable system within the semester and has shaped it at every step.</p>",
 rubric:[[10,"Recommends a methodology and justifies it from the scenario (partial requirements, early screens)"],[10,"Compares fairly with at least one alternative (e.g., why not Waterfall)"],[10,"Describes roles, iteration length and events concretely"],[10,"Explains how requirement changes are captured and prioritized"],[10,"Testing strategy covers several levels, including user acceptance before go-live"]],
 exp:"Essays are marked on reasoning, not length. Answer every numbered part, tie each claim to the scenario, and end with a clear recommendation."},

/* ================= M2 DATA MANAGEMENT ================= */
{id:"DM20",d:"DM",t:"DM-IDX",br:"B-tree structure",type:"mcq",pts:10,
 q:"Most relational databases store a standard index as which data structure, kept balanced so a lookup takes about O(log n) steps?",
 opts:["Linked list","Unsorted array","Stack","B-tree (B+ tree)"],ans:3,
 exp:"A <b>B+ tree</b> is a wide, balanced search tree; its leaves are linked in key order, which also makes range queries (BETWEEN, ORDER BY) fast. Hash indexes exist too but only help equality lookups."},

{id:"DM21",d:"DM",t:"DM-IDX",br:"Clustered vs non-clustered",type:"mcq",pts:10,
 q:"How many <b>clustered</b> indexes can one table have?",
 opts:["One, because it sets the physical order of the rows","Two: one ascending, one descending","One per column","Unlimited"],ans:0,
 exp:"A clustered index stores the table rows themselves in key order, and rows can only be stored in one order. Non-clustered indexes are separate structures that point to the rows; a table can have many."},

{id:"DM22",d:"DM",t:"DM-IDX",br:"Composite & covering indexes",type:"mcq",pts:10,
 q:"The query <code>SELECT last_name, first_name FROM student WHERE course = 'BSIT'</code> runs constantly. An index on <code>(course, last_name, first_name)</code> lets the database answer it without reading the table at all. What is this kind of index called?",
 opts:["A foreign key","A clustered index","A bitmap index","A covering index"],ans:3,
 exp:"A <b>covering index</b> contains every column the query needs, so the answer comes from the index alone (an index-only scan)."},

{id:"DM23",d:"DM",t:"DM-QRY",br:"Joins",type:"mcq",pts:10,
 q:"<code>EMPLOYEE(emp_id, name, manager_id)</code> stores each employee's manager as another row of the same table. To list each employee next to their manager's name, which join do you need?",
 opts:["A natural join with DEPARTMENT","A cross join","A UNION","A self join"],ans:3,
 exp:"A <b>self join</b> joins the table to itself with two aliases: <code>FROM employee e JOIN employee m ON e.manager_id = m.emp_id</code>. Use LEFT JOIN to keep the top boss, who has no manager."},

{id:"DM24",d:"DM",t:"DM-QRY",br:"Subqueries & EXISTS",type:"code",pts:15,lang:"SQL",
 q:"List the names of students who are <b>not enrolled</b> in any course. Fill in the blank.",
 code:`SELECT s.name
FROM student s
WHERE [[1]] (SELECT 1
               FROM enrollment e
               WHERE e.student_id = s.student_id);`,
 blanks:[["not exists"]],w:[12],
 exp:"<b>NOT EXISTS</b> is true when the correlated subquery returns no rows for that student. <code>NOT IN</code> also works but behaves badly if the subquery can return NULL."},

{id:"DM25",d:"DM",t:"DM-QRY",br:"Views",type:"mcq",pts:10,
 q:"Advisers should see only students' names and courses, never their grades or home addresses. What is the best database object for this?",
 opts:["A trigger that deletes the extra columns","A second copy of the STUDENT table","A view with only those columns, with SELECT granted on the view and not on the table","A composite index on name and course"],ans:2,
 exp:"A <b>view</b> is a stored query. Granting access to the view instead of the base table limits what users can see without copying data."},

{id:"DM26",d:"DM",t:"DM-QRY",br:"Set operators",type:"mcq",pts:10,
 q:"Table A has 3 distinct rows and table B has 4 distinct rows; 2 rows are identical in both tables. How many rows does <code>SELECT * FROM A UNION SELECT * FROM B</code> return?",
 opts:["5","7","2","12"],ans:0,
 exp:"<b>UNION</b> removes duplicates: 3 + 4 − 2 = <b>5</b>. <code>UNION ALL</code> keeps them and returns 7."},

{id:"DM27",d:"DM",t:"DM-SCH",br:"DDL / DML / DCL / TCL",type:"match",pts:20,
 q:"Classify each SQL statement.",
 items:[["CREATE TABLE course (...)","DDL"],["INSERT INTO course VALUES (...)","DML"],["GRANT SELECT ON course TO adviser","DCL"],["COMMIT","TCL"],["ALTER TABLE course ADD units INT","DDL"],["UPDATE course SET units = 3","DML"]],
 pool:["DDL","DML","DCL","TCL"],
 exp:"DDL defines structure, DML changes data, DCL controls permissions, TCL ends or controls transactions (COMMIT, ROLLBACK, SAVEPOINT)."},

{id:"DM28",d:"DM",t:"DM-SCH",br:"Normalization 1NF–BCNF",type:"mcq",pts:10,
 q:"<code>STUDENT(student_id, name, zip_code, city)</code>. The key is student_id, and city is determined by zip_code. Which normal form is violated, and what is the fix?",
 opts:["2NF; split the composite key","3NF; move zip_code and city to a ZIP table","1NF; city is not atomic","None; the table is in BCNF"],ans:1,
 exp:"student_id → zip_code → city is a <b>transitive dependency</b> (a non-key column depends on another non-key column), which breaks <b>3NF</b>. Fix: ZIP(zip_code, city) and keep zip_code as a foreign key in STUDENT."},

{id:"DM29",d:"DM",t:"DM-SCH",br:"Denormalization",type:"mcq",pts:10,
 q:"A reporting dashboard joins six tables and runs slowly, and the data changes only once a day. The team stores pre-computed totals in a summary table. What is this called?",
 opts:["Normalization","Denormalization","Referential integrity","Sharding"],ans:1,
 exp:"<b>Denormalization</b> adds controlled redundancy to speed up reads. It is reasonable when data changes rarely and the copy can be refreshed on a schedule."},

{id:"DM30",d:"DM",t:"DM-KEY",br:"Surrogate vs natural keys",type:"mcq",pts:10,
 q:"A CUSTOMER table uses an auto-increment <code>customer_id</code> as its primary key instead of the customer's email. What kind of key is customer_id?",
 opts:["A natural key","A foreign key","A surrogate key","A composite key"],ans:2,
 exp:"A <b>surrogate key</b> has no business meaning; it exists only to identify rows. It never changes, unlike an email (a natural key), which keeps foreign keys stable."},

{id:"DM31",d:"DM",t:"DM-KEY",br:"Foreign keys & referential integrity",type:"mcq",pts:10,
 q:"<code>ENROLLMENT.student_id</code> references STUDENT with <code>ON DELETE RESTRICT</code>. Someone tries to delete a student who still has enrollments. What happens?",
 opts:["The student and all enrollments are deleted","The enrollments' student_id becomes NULL","The delete is rejected","The student is deleted and the enrollments stay, pointing to nothing"],ans:2,
 exp:"RESTRICT protects <b>referential integrity</b> by refusing the delete. CASCADE would delete the enrollments too; SET NULL would clear the reference."},

{id:"DM32",d:"DM",t:"DM-KEY",br:"NULL rules",type:"mcq",pts:10,
 q:"Which column may legally contain NULL?",
 opts:["The primary key","A foreign key for an optional relationship (e.g., an employee with no assigned parking slot)","Any column of a composite primary key","A column with a NOT NULL constraint"],ans:1,
 exp:"Primary key columns can never be NULL (entity integrity). A <b>foreign key</b> may be NULL when the relationship is optional, unless it is declared NOT NULL."},

{id:"DM33",d:"DM",t:"DM-TXN",br:"ACID",type:"match",pts:20,
 q:"A fund transfer moves ₱1,000 from account A to account B. Match each guarantee to its ACID property.",
 items:[["Either both the debit and the credit happen, or neither does","Atomicity"],["The total balance and every constraint are still valid after the transfer","Consistency"],["Another transaction never sees A debited but B not yet credited","Isolation"],["Once committed, the transfer survives a power failure","Durability"]],
 pool:["Atomicity","Consistency","Isolation","Durability","Availability"],
 exp:"ACID is what makes a transaction trustworthy. Availability belongs to the CIA triad and the CAP theorem, not ACID."},

{id:"DM34",d:"DM",t:"DM-TXN",br:"Isolation levels & anomalies",type:"match",pts:20,
 q:"Match each concurrency problem to its description.",
 items:[["T1 reads a value that T2 changed but has not committed; T2 then rolls back","Dirty read"],["T1 reads a row twice and gets different values because T2 updated and committed in between","Non-repeatable read"],["T1 runs the same query twice and new rows appear because T2 inserted them","Phantom read"],["T1 and T2 both read a balance and write back; one write overwrites the other","Lost update"]],
 pool:["Dirty read","Non-repeatable read","Phantom read","Lost update","Deadlock"],
 exp:"Read Committed stops dirty reads, Repeatable Read also stops non-repeatable reads, and Serializable also stops phantoms."},

{id:"DM35",d:"DM",t:"DM-TXN",br:"Isolation levels & anomalies",type:"mcq",pts:10,
 q:"What is the lowest ANSI isolation level that prevents dirty reads?",
 opts:["Read Uncommitted","Read Committed","Repeatable Read","Serializable"],ans:1,
 exp:"<b>Read Committed</b> lets a transaction read only committed data. Read Uncommitted allows dirty reads; the higher levels prevent more anomalies at the cost of concurrency."},

{id:"DM36",d:"DM",t:"DM-TXN",br:"Locks & deadlock",type:"mcq",pts:10,
 q:"T1 locks row A and waits for row B. T2 locks row B and waits for row A. What is this, and what does the DBMS usually do?",
 opts:["A deadlock; the DBMS detects it and rolls back one transaction as the victim","A dirty read; the DBMS ignores it","Normal locking; both eventually finish on their own","A phantom read; the DBMS adds an index"],ans:0,
 exp:"Each waits for the other forever: a <b>deadlock</b>. The DBMS detects the cycle and aborts one transaction so the other can finish. Locking rows in a consistent order helps prevent it."},

{id:"DM37",d:"DM",t:"DM-TXN",br:"Recovery: redo / undo",type:"mcq",pts:10,
 q:"After a crash, the recovery process reads the transaction log. What happens to committed and uncommitted transactions?",
 opts:["Committed ones are redone; uncommitted ones are undone","Both are undone","Both are redone","Committed ones are undone; uncommitted ones are redone"],ans:0,
 exp:"<b>Redo</b> re-applies committed changes that may not have reached disk (durability). <b>Undo</b> rolls back changes from transactions that never committed (atomicity)."},

{id:"DM38",d:"DM",t:"DM-TXN",br:"Locks & deadlock",type:"mcq",pts:10,
 q:"Two transactions want to <b>read</b> the same row at the same time. Which lock can they both hold?",
 opts:["Exclusive (X) lock","Shared (S) lock","Neither; only one transaction can touch a row","Both can hold exclusive locks if they commit quickly"],ans:1,
 exp:"<b>Shared</b> locks are compatible with each other, so many readers can share a row. An <b>exclusive</b> lock, needed to write, is incompatible with every other lock."},

{id:"DM39",d:"DM",t:"DM-NOSQL",br:"NoSQL types",type:"match",pts:20,
 q:"Match each workload to the NoSQL database type that fits it best.",
 items:[["A product catalog where each item has different attributes, stored as JSON","Document store"],["A login session cache looked up by session ID in microseconds","Key-value store"],["'People you may know' recommendations from friends of friends","Graph database"],["Billions of sensor readings per day, queried by device and time range","Wide-column store"]],
 pool:["Document store","Key-value store","Graph database","Wide-column store","Relational database"],
 exp:"Examples: MongoDB (document), Redis (key-value), Neo4j (graph), Cassandra (wide-column)."},

{id:"DM40",d:"DM",t:"DM-NOSQL",br:"CAP theorem",type:"mcq",pts:10,
 q:"According to the CAP theorem, when a network partition splits a distributed database, it must choose between which two properties?",
 opts:["Consistency and availability","Atomicity and durability","Cost and performance","Confidentiality and integrity"],ans:0,
 exp:"Partition tolerance is a given in a distributed system, so during a partition the system either rejects some requests to stay <b>consistent</b> or answers them and stays <b>available</b> with possibly stale data."},

{id:"DM41",d:"DM",t:"DM-NOSQL",br:"OLTP vs OLAP",type:"mcq",pts:10,
 q:"Analysts run heavy queries over five years of sales, summarized by region and month. Which kind of system is built for this?",
 opts:["OLTP system","OLAP system / data warehouse","Key-value cache","Message queue"],ans:1,
 exp:"<b>OLAP</b> (online analytical processing) and data warehouses are optimized for large read-only aggregations over history. <b>OLTP</b> handles many small, fast transactions like enrollments and payments."},

{id:"DM42",d:"DM",t:"DM-NOSQL",br:"ETL & star schema",type:"mcq",pts:10,
 q:"In a star schema for sales, which table holds the measures such as quantity and amount, with foreign keys to date, product and store?",
 opts:["Fact table","Dimension table","Junction table","Lookup cache"],ans:0,
 exp:"The central <b>fact table</b> stores measurable events; the surrounding <b>dimension tables</b> describe them (who, what, when, where). Data is loaded into it through ETL: extract, transform, load."},

{id:"DM43",d:"DM",t:"DM-SCH",br:"Essay",type:"essay",pts:50,words:[250,400],
 q:"<b>Essay.</b> Design a database for the campus clinic. It records patients (students and staff), doctors, appointments and prescriptions; one appointment can produce several prescriptions. Write an essay that (1) names the entities and relationships with their cardinality, (2) gives each table's primary and foreign keys, (3) explains how normalization to 3NF shaped your design, (4) proposes two indexes and justifies them, and (5) names one operation that must run as an atomic transaction.",
 model:"<p>The entities are <b>PATIENT</b>, <b>DOCTOR</b>, <b>APPOINTMENT</b>, <b>PRESCRIPTION</b> and <b>MEDICINE</b>. A patient has many appointments and each appointment belongs to one patient (1:N). A doctor has many appointments (1:N). An appointment produces zero or more prescriptions (1:N). Each prescription line names one medicine, and a medicine appears in many prescriptions (1:N from MEDICINE).</p><p>Keys: PATIENT(<u>patient_id</u>, id_number UNIQUE, type, name, birthdate, contact); DOCTOR(<u>doctor_id</u>, name, specialty); APPOINTMENT(<u>appt_id</u>, patient_id FK, doctor_id FK, appt_datetime, status); MEDICINE(<u>medicine_id</u>, name, unit); PRESCRIPTION(<u>appt_id, medicine_id</u>, dosage, quantity), where both columns are foreign keys and together form a composite primary key. I use surrogate keys so that a student's changing ID number doesn't ripple through foreign keys.</p><p>Normalization: putting the doctor's name inside APPOINTMENT would repeat it on every visit and create update anomalies, so it lives only in DOCTOR (2NF/3NF). Medicine names live in MEDICINE, not in each prescription, which removes a transitive dependency. Every non-key column depends on the key, the whole key and nothing but the key.</p><p>Indexes: (doctor_id, appt_datetime) on APPOINTMENT, because the daily schedule screen filters by doctor and date; and patient_id on APPOINTMENT, because opening a patient's history is the most common lookup. Both are selective and read far more often than written.</p><p>Transaction: saving a consultation inserts the prescriptions, updates the appointment status to Completed and decreases clinic stock. These must commit together, or not at all, so a failure never leaves medicine dispensed with no record.</p>",
 rubric:[[10,"Correct entities and cardinalities, including 1:N from appointment to prescriptions"],[10,"Primary and foreign keys are right; composite or junction key used where needed"],[10,"Explains normalization decisions with a specific anomaly avoided"],[10,"Two indexes tied to real queries, with a reason"],[10,"Names a multi-step operation and explains why it must be atomic"]],
 exp:"A strong design essay ties every table and index back to a requirement in the scenario."},

/* ================= M3 SYSTEMS ARCHITECTURE & INFORMATION SECURITY ================= */
{id:"SA20",d:"SA",t:"SA-ARC",br:"3-tier, MVC, microservices",type:"match",pts:20,
 q:"Match each description to the architecture style.",
 items:[["The whole application is built, tested and deployed as one unit","Monolith"],["Each business capability runs as its own small service with its own database","Microservices"],["Clients send requests to a central server that responds","Client-server"],["Computers share files directly with each other, with no central server","Peer-to-peer"],["Code is split into model, view and controller","MVC"]],
 pool:["Monolith","Microservices","Client-server","Peer-to-peer","MVC","Mainframe"],
 exp:"Microservices scale and deploy independently but add network and data-consistency complexity; a monolith is simpler to start with."},

{id:"SA21",d:"SA",t:"SA-ARC",br:"Scaling & load balancing",type:"mcq",pts:10,
 q:"On enrollment day, traffic spikes. The team adds four more identical web servers and puts a load balancer in front of them. What is this called?",
 opts:["Vertical scaling (scaling up)","Normalization","Horizontal scaling (scaling out)","Fast tracking"],ans:2,
 exp:"<b>Horizontal scaling</b> adds more machines and spreads requests across them. Vertical scaling makes one machine bigger, which has a ceiling and leaves a single point of failure."},

{id:"SA22",d:"SA",t:"SA-ARC",br:"Scaling & load balancing",type:"mcq",pts:10,
 q:"The portal has many web servers but only one database server. If it fails, the whole portal goes down. What is the best fix?",
 opts:["Move the database to the same machine as a web server","Add more web servers","Increase the session timeout","Add a replicated standby database with automatic failover"],ans:3,
 exp:"The database is a <b>single point of failure</b>. Replication keeps a copy in sync, and failover switches to it automatically. More web servers don't help if the data tier is down."},

{id:"SA23",d:"SA",t:"SA-FLW",br:"Pseudocode",type:"mcq",pts:10,
 q:"What does this pseudocode print?<pre class='stem'>x ← 0\nFOR i ← 1 TO 5\n    IF i MOD 2 = 0 THEN\n        x ← x + i\n    END IF\nEND FOR\nPRINT x</pre>",
 opts:["15","9","6","4"],ans:2,
 exp:"Only even i are added: 2 + 4 = <b>6</b>. Adding the odd numbers would give 9; adding all would give 15."},

{id:"SA24",d:"SA",t:"SA-FLW",br:"Pre-test vs post-test loops",type:"mcq",pts:10,
 q:"In a flowchart, the process box comes <b>before</b> the decision that loops back to it. Which loop is this?",
 opts:["A while loop (pre-test): may run zero times","A do-while loop (post-test): always runs at least once","A FOR loop that never runs","Not a loop"],ans:1,
 exp:"Testing after the body is a <b>post-test</b> (do-while) loop, so the body always runs once. A while loop tests first."},

{id:"SA25",d:"SA",t:"SA-FLW",br:"Decision tables",type:"mcq",pts:10,
 q:"Free shipping applies if the customer is a member <b>and</b> the order is at least ₱1,000. A full decision table for these two yes/no conditions has how many rules (columns)?",
 opts:["2","3","4","8"],ans:2,
 exp:"Each yes/no condition doubles the combinations: 2² = <b>4</b> rules (Y-Y, Y-N, N-Y, N-N). Only Y-Y gets free shipping. Three conditions would give 8."},

{id:"SA26",d:"SA",t:"SA-AUTH",br:"OTP: TOTP & HOTP",type:"mcq",pts:10,
 q:"An authenticator app shows a 6-digit code that changes every 30 seconds. What kind of one-time password is it?",
 opts:["HOTP (counter-based)","A biometric template","A static password","TOTP (time-based)"],ans:3,
 exp:"<b>TOTP</b> derives the code from a shared secret and the current time. <b>HOTP</b> uses a counter that increases with each use. Both are possession factors: you need the device holding the secret."},

{id:"SA27",d:"SA",t:"SA-AUTH",br:"Biometrics: FAR / FRR",type:"mcq",pts:10,
 q:"The security office makes the fingerprint scanner's matching threshold stricter. What usually happens?",
 opts:["False acceptance rate goes down, false rejection rate goes up","Both rates go down","False acceptance rate goes up, false rejection rate goes down","Nothing; the rates are fixed"],ans:0,
 exp:"Stricter matching lets fewer impostors in (lower <b>FAR</b>) but rejects more legitimate users (higher <b>FRR</b>). The point where they are equal is the crossover error rate, used to compare systems."},

{id:"SA28",d:"SA",t:"SA-AUTH",br:"Access control: DAC / MAC / RBAC",type:"match",pts:20,
 q:"Match each access rule to the access control model.",
 items:[["The owner of a shared folder decides who may read it","DAC"],["Files carry labels like Confidential and Secret; users can't change who has access","MAC"],["Permissions are given to roles such as Registrar or Faculty; users get roles","RBAC"],["Access depends on department, time of day and device","ABAC"]],
 pool:["DAC","MAC","RBAC","ABAC"],
 exp:"Discretionary (owner decides), Mandatory (system-enforced labels), Role-based and Attribute-based access control. These are authorization, which comes after authentication."},

{id:"SA29",d:"SA",t:"SA-AUTH",br:"SSO & OAuth",type:"mcq",pts:10,
 q:"A study-planner app asks to read your Google Calendar. You approve on Google's page, and the app gets a limited token, never your Google password. Which standard is this?",
 opts:["OAuth 2.0","FTP","SMTP","WEP"],ans:0,
 exp:"<b>OAuth 2.0</b> delegates limited access through tokens. OpenID Connect, built on top of it, adds sign-in, which is how 'Sign in with Google' single sign-on works."},

{id:"SA30",d:"SA",t:"SA-ZIG",br:"IEEE 802.15.4",type:"mcq",pts:10,
 q:"Zigbee's physical and MAC layers are defined by which IEEE standard?",
 opts:["IEEE 802.11 (Wi-Fi)","IEEE 802.3 (Ethernet)","IEEE 802.15.4","IEEE 802.15.1 (Bluetooth)"],ans:2,
 exp:"<b>IEEE 802.15.4</b> defines low-rate wireless personal area networks; Zigbee adds the network (mesh routing), security and application layers on top."},

{id:"SA31",d:"SA",t:"SA-ZIG",br:"Coordinator, router, end device",type:"match",pts:20,
 q:"Match each Zigbee device role to its description.",
 items:[["Starts the network and manages security keys; exactly one per network","Coordinator"],["Relays messages for other devices; usually mains-powered","Router"],["Battery sensor that sleeps most of the time and talks only to its parent","End device"]],
 pool:["Coordinator","Router","End device","Access point"],
 exp:"Routers form the mesh backbone. End devices can sleep because their parent router holds messages for them, which is how they last years on batteries."},

{id:"SA32",d:"SA",t:"SA-ZIG",br:"Mesh & star topologies",type:"match",pts:20,
 q:"Match each description to the network topology.",
 items:[["Every device connects to one central hub; if the hub fails, everything stops","Star"],["Devices relay for each other, and traffic re-routes when one fails","Mesh"],["Parent-child branches spread out from a root","Tree"],["All devices share one backbone cable","Bus"]],
 pool:["Star","Mesh","Tree","Bus","Ring"],
 exp:"Zigbee supports star, tree and mesh; mesh gives it range and self-healing."},

{id:"SA33",d:"SA",t:"SA-ZIG",br:"MQTT & OSI layers",type:"match",pts:20,
 q:"Match each item to the OSI layer it belongs to.",
 items:[["Radio signals and bit encoding","Physical"],["Frames and MAC addresses","Data link"],["IP addresses and routing","Network"],["TCP, UDP and port numbers","Transport"],["HTTP, MQTT and DNS","Application"]],
 pool:["Physical","Data link","Network","Transport","Session","Application"],
 exp:"IEEE 802.15.4 covers the physical and data link layers for Zigbee. MQTT, the publish/subscribe protocol many IoT gateways use, sits at the application layer over TCP."},

{id:"SA34",d:"SA",t:"SA-ZIG",br:"IoT protocol comparison",type:"mcq",pts:10,
 q:"Room sensors publish readings to topics on a broker, and dashboards subscribe to the topics they need. The protocol is lightweight and designed for unreliable networks. Which protocol is this?",
 opts:["MQTT","FTP","SMTP","SNMP"],ans:0,
 exp:"<b>MQTT</b> uses a publish/subscribe model through a broker, with tiny headers and quality-of-service levels, which suits IoT devices and gateways."},

{id:"SA35",d:"SA",t:"SA-KEY",br:"Hashing & salting",type:"mcq",pts:10,
 q:"Why does a system add a unique random <b>salt</b> to each password before hashing it?",
 opts:["To replace the need for HTTPS","So the password can be decrypted later","To make the hash shorter","So identical passwords produce different hashes and precomputed rainbow tables don't work"],ans:3,
 exp:"Without salts, everyone with the password 'password123' has the same hash, and attackers can look hashes up in precomputed tables. Salts force attackers to crack each hash separately; slow hashes like bcrypt make that expensive."},

{id:"SA36",d:"SA",t:"SA-KEY",br:"PKI & certificates",type:"mcq",pts:10,
 q:"Why does your browser trust the SLU portal's HTTPS certificate?",
 opts:["It is signed by a certificate authority whose root certificate is in the browser's trust store","The certificate contains the portal's private key","The site uses port 443","The certificate is encrypted with AES"],ans:0,
 exp:"<b>PKI</b> is a chain of trust: a CA verifies the site's identity and signs its certificate; the browser checks that signature against root CAs it already trusts. The private key never leaves the server."},

{id:"SA37",d:"SA",t:"SA-KEY",br:"TLS / HTTPS",type:"order",pts:15,
 q:"Put the main steps of setting up an HTTPS (TLS) connection in order.",
 items:["Browser sends a hello with the cipher suites it supports","Server replies with its certificate","Browser verifies the certificate against trusted CAs","Both sides use asymmetric key exchange to agree on a session key","All further data is encrypted with the symmetric session key"],
 exp:"Asymmetric cryptography is used only to authenticate the server and agree on a key; the bulk data then uses fast symmetric encryption."},

{id:"SA38",d:"SA",t:"SA-ATK",br:"CIA triad",type:"match",pts:20,
 q:"Match each incident to the part of the CIA triad it violates.",
 items:[["A spreadsheet of student grades is leaked online","Confidentiality"],["An attacker changes a grade in the database","Integrity"],["A flood of traffic takes the portal down during enrollment","Availability"],["An email is altered in transit before it reaches the registrar","Integrity"]],
 pool:["Confidentiality","Integrity","Availability"],
 exp:"Confidentiality: only authorized people can read. Integrity: data isn't changed without authorization. Availability: authorized users can use the service when they need it."},

{id:"SA39",d:"SA",t:"SA-ATK",br:"Injection & XSS",type:"mcq",pts:10,
 q:"A login page builds its query as <code>\"SELECT * FROM users WHERE name = '\" + input + \"'\"</code>. Typing <code>' OR '1'='1</code> logs anyone in. What is the best fix?",
 opts:["Limit the username to 20 characters","Hide the error messages","Use parameterized queries (prepared statements)","Use HTTPS"],ans:2,
 exp:"This is <b>SQL injection</b>. Parameterized queries send the input as data, never as SQL code. Input validation and least-privilege database accounts are good extra layers."},

{id:"SA40",d:"SA",t:"SA-ATK",br:"Injection & XSS",type:"mcq",pts:10,
 q:"A forum lets a user post a comment containing <code>&lt;script&gt;</code> code, and the script runs in every visitor's browser. What attack is this?",
 opts:["Denial of service","SQL injection","Cross-site scripting (XSS)","Man-in-the-middle"],ans:2,
 exp:"Stored <b>XSS</b>: untrusted input is shown as HTML. The fix is to encode output (so &lt; shows as text), validate input and use a Content Security Policy."},

{id:"SA41",d:"SA",t:"SA-ATK",br:"Phishing, MITM, DDoS, ransomware",type:"match",pts:20,
 q:"Match each attack to its description.",
 items:[["A fake 'SLU IT' email asks students to confirm their password on a look-alike page","Phishing"],["Thousands of hijacked devices flood the portal with requests","DDoS"],["An attacker on café Wi-Fi intercepts and alters traffic between a laptop and a site","Man-in-the-middle"],["Files on the shared drive are encrypted and a payment is demanded","Ransomware"],["A script tries thousands of passwords against one account","Brute force"]],
 pool:["Phishing","DDoS","Man-in-the-middle","Ransomware","Brute force","SQL injection"],
 exp:"Defenses: training and MFA (phishing), rate limiting and CDNs (DDoS), TLS (MITM), offline backups and patching (ransomware), lockouts and MFA (brute force)."},

{id:"SA42",d:"SA",t:"SA-ATK",br:"Firewall, DMZ, IDS / IPS",type:"mcq",pts:10,
 q:"Which device sits inline on the network and automatically <b>blocks</b> traffic that matches attack signatures?",
 opts:["IDS","IPS","Hub","DNS server"],ans:1,
 exp:"An <b>IPS</b> (intrusion prevention system) is inline and can drop traffic. An <b>IDS</b> only watches a copy of the traffic and raises alerts."},

{id:"SA43",d:"SA",t:"SA-ATK",br:"Firewall, DMZ, IDS / IPS",type:"mcq",pts:10,
 q:"Where should the university's public web server be placed?",
 opts:["Directly on the internet with no firewall","Inside the internal network next to the database","In a DMZ, separated by firewalls from both the internet and the internal network","On a student's laptop"],ans:2,
 exp:"A <b>DMZ</b> (demilitarized zone) holds public-facing servers. If one is compromised, the attacker still faces a firewall before reaching internal systems: defense in depth."},

{id:"SA44",d:"SA",t:"SA-ZIG",br:"Essay",type:"essay",pts:50,words:[250,400],
 q:"<b>Essay.</b> The campus is installing battery-powered occupancy sensors in 300 classrooms. Readings go to a server, and building staff view them on a web dashboard. Write an essay that (1) justifies Zigbee for the sensor network and describes its structure, (2) explains how data gets securely from the sensors to the server, (3) designs authentication and authorization for the dashboard, and (4) identifies two security or availability risks and how you would handle each.",
 model:"<p>Zigbee fits because the sensors run on batteries, send tiny messages and are spread across buildings. Zigbee (IEEE 802.15.4) devices sleep most of the time and last years on batteries, and its <b>mesh</b> lets mains-powered <b>routers</b> in corridors relay messages from far rooms to the single <b>coordinator</b>, re-routing if a router fails. Its data rate, up to 250 kbps, is far more than an occupied/vacant reading needs. Wi-Fi would drain the batteries; BLE has shorter range and smaller networks.</p><p>Each building has a gateway attached to the coordinator. Zigbee traffic is encrypted with <b>AES-128</b> using a network key, and new sensors join with install codes rather than the default key. The gateway publishes readings with <b>MQTT over TLS</b> to a broker on the server, so the data is encrypted end to end and the server's certificate proves its identity.</p><p>Staff log in to the dashboard with their university account through <b>single sign-on</b> plus <b>MFA</b>: a password (knowledge) and a TOTP app code (possession). Authorization is <b>role-based</b>: facilities staff see live occupancy, security staff see after-hours alerts, and only administrators can add or remove sensors.</p><p>Risk 1, a rogue device joining the network to inject fake readings: mitigate with install codes, a closed join window and alerts for unknown devices. Risk 2, the server going down and losing data: mitigate by buffering readings at each gateway and running a replicated database with automatic failover, with RTO and RPO agreed with facilities. Together these give a network that is cheap to run, protected at every hop and resilient.</p>",
 rubric:[[10,"Justifies Zigbee with power, mesh, scale and data rate, and names the device roles"],[10,"Secures the path: Zigbee encryption plus TLS (or equivalent) from gateway to server"],[10,"Dashboard uses MFA with two different factors"],[10,"Authorization by role (RBAC) or similar least-privilege design"],[10,"Two concrete risks, each with a sensible response"]],
 exp:"Name the technology, then always say why it fits this scenario. Specific mechanisms (AES-128, TLS, TOTP, RBAC) earn more than general statements like 'make it secure'."},

/* ================= M4 IT BUSINESS ================= */
{id:"IB19",d:"IB",t:"IB-RSK",br:"Risk register & P-I matrix",type:"mcq",pts:10,
 q:"Which project document lists every identified risk with its owner, probability, impact, planned response and current status?",
 opts:["Change log","Issue log","WBS dictionary","Risk register"],ans:3,
 exp:"The <b>risk register</b> tracks things that might happen. The issue log tracks problems that are already happening."},

{id:"IB20",d:"IB",t:"IB-RSK",br:"Risk register & P-I matrix",type:"short",pts:15,
 q:"On a probability-impact matrix, risk A has probability 0.7 and impact 0.8; risk B has probability 0.2 and impact 0.9. Compute each risk score (P × I).",
 blanks:[{label:"Risk A score",accept:["0.56"],w:6,num:true},{label:"Risk B score",accept:["0.18"],w:6,num:true}],
 exp:"A: 0.7 × 0.8 = <b>0.56</b>. B: 0.2 × 0.9 = <b>0.18</b>. Risk A gets attention first even though B has the bigger impact."},

{id:"IB21",d:"IB",t:"IB-RSK",br:"EMV",type:"short",pts:15,
 q:"A server failure would cost ₱500,000 and has a 10% chance this year. A ₱30,000 backup solution cuts the chance to 2%. Give the expected loss (EMV, as a positive number) before and after the mitigation.",
 blanks:[{label:"Before (₱)",accept:["50000"],w:10,num:true},{label:"After (₱)",accept:["10000"],w:10,num:true}],
 exp:"Before: 0.10 × 500,000 = <b>₱50,000</b>. After: 0.02 × 500,000 = <b>₱10,000</b>. The mitigation saves ₱40,000 of expected loss for ₱30,000, so it is worth doing."},

{id:"IB22",d:"IB",t:"IB-RSK",br:"BCP / DRP: RTO & RPO",type:"match",pts:20,
 q:"Match each term to its meaning.",
 items:[["Maximum acceptable time to restore a service after a disaster","RTO"],["Maximum acceptable data loss, measured in time","RPO"],["Plan for keeping critical business functions running during a disruption","Business continuity plan"],["Plan for restoring IT systems and data after a disaster","Disaster recovery plan"],["A fully equipped standby site that can take over within minutes","Hot site"]],
 pool:["RTO","RPO","Business continuity plan","Disaster recovery plan","Hot site","Cold site"],
 exp:"If backups run every 4 hours, the RPO can be no better than 4 hours. A cold site has space and power but no ready equipment, so recovery takes much longer."},

{id:"IB23",d:"IB",t:"IB-SLA",br:"SLO & SLI",type:"match",pts:20,
 q:"Match each item to SLI, SLO or SLA.",
 items:[["Last month's measured uptime was 99.95%","SLI"],["The internal target is 99.9% uptime per month","SLO"],["The signed contract with targets, measurement rules and service credits","SLA"]],
 pool:["SLI","SLO","SLA","OLA"],
 exp:"Indicator (what you measure) → Objective (the target) → Agreement (the contract that promises it, with consequences)."},

{id:"IB24",d:"IB",t:"IB-SLA",br:"ITIL incident, problem, change",type:"match",pts:20,
 q:"Match each activity to the ITIL practice.",
 items:[["Restore the portal as fast as possible after it goes down","Incident management"],["Find the root cause of outages that keep happening every Monday","Problem management"],["Assess and approve a database upgrade before it is deployed","Change management"],["Handle a student's standard request for a new email account","Request fulfilment"],["The single point of contact users call or email","Service desk"]],
 pool:["Incident management","Problem management","Change management","Request fulfilment","Service desk","Capacity management"],
 exp:"Incidents are about restoring service now; problems are about the underlying cause so incidents stop recurring."},

{id:"IB25",d:"IB",t:"IB-SLA",br:"Uptime math",type:"short",pts:15,
 q:"In a 30-day month, a service was down for a total of 7.2 hours. What was its availability, in percent?",
 blanks:[{label:"Availability (%)",accept:["99"],w:8,num:true}],
 exp:"30 × 24 = 720 hours. (720 − 7.2) / 720 = 712.8 / 720 = <b>99%</b>. That misses a 99.9% SLA, which allows only 43.2 minutes."},

{id:"IB26",d:"IB",t:"IB-SWOT",br:"PEST",type:"match",pts:20,
 q:"A company is planning a food-delivery app in Baguio. Classify each external factor with PEST.",
 items:[["New data privacy rules from the National Privacy Commission","Political"],["The peso weakens, so imported servers cost more","Economic"],["Students now prefer ordering on their phones","Social"],["5G coverage expands across the city","Technological"]],
 pool:["Political","Economic","Social","Technological"],
 exp:"PEST scans the external environment; its results feed the Opportunities and Threats in SWOT. Extended versions add Legal and Environmental (PESTLE)."},

{id:"IB27",d:"IB",t:"IB-SWOT",br:"Porter's Five Forces",type:"match",pts:20,
 q:"Match each situation for the food-delivery app to Porter's Five Forces.",
 items:[["New delivery apps can launch easily and cheaply","Threat of new entrants"],["Only one company provides the payment gateway","Bargaining power of suppliers"],["Customers can switch apps for free","Bargaining power of buyers"],["Customers could just call the restaurant directly","Threat of substitutes"],["Existing apps compete hard with discounts","Competitive rivalry"]],
 pool:["Threat of new entrants","Bargaining power of suppliers","Bargaining power of buyers","Threat of substitutes","Competitive rivalry"],
 exp:"The stronger the five forces, the less profitable the industry. They describe the industry as a whole, while SWOT describes one company."},

{id:"IB28",d:"IB",t:"IB-SWOT",br:"BCG matrix",type:"match",pts:20,
 q:"Place each product on the BCG growth-share matrix.",
 items:[["High market share in a fast-growing market","Star"],["High market share in a slow-growing market; generates cash","Cash cow"],["Low market share in a fast-growing market; needs investment","Question mark"],["Low market share in a slow-growing market","Dog"]],
 pool:["Star","Cash cow","Question mark","Dog"],
 exp:"A common strategy: use cash cows to fund promising question marks and stars, and divest dogs."},

{id:"IB29",d:"IB",t:"IB-SWOT",br:"Value chain",type:"mcq",pts:10,
 q:"In Porter's value chain, how are technology development (including IT), human resource management and procurement classified?",
 opts:["Support activities","Primary activities","Threats","Cash cows"],ans:0,
 exp:"<b>Support activities</b> (firm infrastructure, HR, technology development, procurement) help the <b>primary activities</b>: inbound logistics, operations, outbound logistics, marketing and sales, and service."},

{id:"IB30",d:"IB",t:"IB-CLD",br:"Public, private, hybrid, community",type:"match",pts:20,
 q:"Match each setup to its cloud deployment model.",
 items:[["Services run by AWS and shared by many unrelated customers","Public cloud"],["A cloud used by one organization only, on-site or hosted","Private cloud"],["Medical records stay on-premises, the website runs on a public cloud, and the two are connected","Hybrid cloud"],["Several universities share one cloud built for their common needs","Community cloud"]],
 pool:["Public cloud","Private cloud","Hybrid cloud","Community cloud"],
 exp:"Service models (IaaS, PaaS, SaaS) say what you rent; deployment models say who shares it."},

{id:"IB31",d:"IB",t:"IB-CLD",br:"VMs vs containers",type:"mcq",pts:10,
 q:"Which technology packages an application with its libraries, shares the host operating system's kernel and starts in seconds?",
 opts:["A container (e.g., Docker)","A full virtual machine with its own guest OS","A physical server","A SaaS subscription"],ans:0,
 exp:"<b>Containers</b> are lighter than VMs because they don't carry a full guest OS. VMs give stronger isolation; containers are faster to start and denser to run."},

{id:"IB32",d:"IB",t:"IB-CLD",br:"CapEx vs OpEx",type:"mcq",pts:10,
 q:"The university stops buying servers every five years and pays a monthly cloud bill instead. How does its IT spending change?",
 opts:["From CapEx to OpEx","From OpEx to CapEx","From fixed to sunk cost","It doesn't change"],ans:0,
 exp:"Buying servers is <b>capital expenditure</b> (a large up-front asset). Cloud fees are <b>operating expenditure</b>, paid as used, which also makes it easier to scale up or down."},

{id:"IB33",d:"IB",t:"IB-WBS",br:"RACI matrix",type:"match",pts:20,
 q:"Match each RACI letter to its meaning.",
 items:[["Does the work on the task","Responsible"],["Owns the result and signs off; only one per task","Accountable"],["Asked for input before the work is done","Consulted"],["Told about progress or the result","Informed"]],
 pool:["Responsible","Accountable","Consulted","Informed","Approver"],
 exp:"A RACI matrix maps people to WBS work packages. Several people can be Responsible, but exactly one is Accountable."},

{id:"IB34",d:"IB",t:"IB-WBS",br:"WBS dictionary & scope baseline",type:"mcq",pts:10,
 q:"Which three items together make up the scope baseline?",
 opts:["RACI, issue log and lessons learned","Gantt chart, budget and risk register","Charter, contract and invoice","Scope statement, WBS and WBS dictionary"],ans:3,
 exp:"The approved <b>scope statement</b>, <b>WBS</b> and <b>WBS dictionary</b> form the scope baseline; scope changes are measured against it through change control."},

{id:"IB35",d:"IB",t:"IB-WBS",br:"Gantt chart",type:"mcq",pts:10,
 q:"On a Gantt chart, what does a diamond usually represent?",
 opts:["A resource","A summary task","A milestone (an event with zero duration)","A dependency arrow"],ans:2,
 exp:"Bars show tasks over time, arrows show dependencies, and diamonds mark <b>milestones</b> such as 'Design approved'."},

{id:"IB36",d:"IB",t:"IB-NET",br:"Crashing, fast tracking & EVM",type:"mcq",pts:10,
 q:"To save time, the team starts coding before the design is fully finished, although the plan had them in sequence. What is this technique?",
 opts:["Crashing","Resource leveling","Fast tracking","Decomposition"],ans:2,
 exp:"<b>Fast tracking</b> overlaps activities planned in sequence; it adds risk of rework. <b>Crashing</b> adds resources to critical activities and adds cost."},

{id:"IB37",d:"IB",t:"IB-NET",br:"Forward & backward pass",type:"short",pts:15,
 q:"Do the forward and backward pass on this network (A3 → B4 → D5 → F2 and A3 → C2 → E3 → F2). What is the <b>earliest start</b> of activity F, and the <b>latest start</b> of activity E?",
 blanks:[{label:"ES of F (day)",accept:["12"],w:6,num:true},{label:"LS of E (day)",accept:["9"],w:6,num:true}],
 exp:"Forward pass: B finishes at 3 + 4 = 7, D at 7 + 5 = 12; C finishes at 5, E at 8. F waits for both, so ES(F) = max(12, 8) = <b>12</b>. Backward pass: F must start by 12, so E must finish by 12 and start by 12 − 3 = <b>9</b>. E's float is 9 − 5 = 4."},

{id:"IB38",d:"IB",t:"IB-NET",br:"Crashing, fast tracking & EVM",type:"short",pts:15,
 q:"Budget at completion is ₱1,000,000. At the status date, PV = ₱450,000, EV = ₱400,000 and AC = ₱500,000. Compute CPI and SPI (two decimals).",
 blanks:[{label:"CPI",accept:["0.8"],w:6,num:true,tol:0.005},{label:"SPI",accept:["0.89"],w:6,num:true,tol:0.006}],
 exp:"CPI = EV / AC = 400 / 500 = <b>0.80</b>: over budget. SPI = EV / PV = 400 / 450 ≈ <b>0.89</b>: behind schedule. At this rate EAC = BAC / CPI = ₱1,250,000."},

{id:"IB39",d:"IB",t:"IB-CLD",br:"Essay",type:"essay",pts:50,words:[250,400],
 q:"<b>Essay.</b> The university wants to move its student portal from an aging on-premises server to the cloud. Write a short business case that (1) recommends a cloud service model and deployment model, (2) lists the key terms you'd require in the SLA, (3) gives a SWOT of the move, (4) names two risks with a response for each, and (5) outlines the migration as WBS-level phases.",
 model:"<p>I recommend <b>PaaS on a public cloud</b>, in a hybrid setup. The portal's code moves to a managed application platform and managed database, so the provider handles servers, OS patches and scaling, and the small IT team focuses on the application. The identity system stays on-premises and connects to the cloud, which makes this a hybrid deployment.</p><p>The SLA should state <b>99.9% monthly availability</b> (at most 43.2 minutes of downtime), response times for critical incidents, data backup frequency with an RPO of one hour, data stored in-region to comply with the Data Privacy Act, service credits if targets are missed, and an exit clause allowing us to export all data.</p><p>SWOT: <i>Strengths</i>, an existing team that knows the portal's code. <i>Weaknesses</i>, little cloud experience and a portal that wasn't built to scale out. <i>Opportunities</i>, automatic scaling on enrollment day and moving spending from CapEx to OpEx. <i>Threats</i>, vendor lock-in and rising exchange rates on dollar-priced services.</p><p>Risks: an outage during enrollment, which we <b>mitigate</b> with multi-zone deployment and a load test before go-live and partly <b>transfer</b> through SLA credits; and a data breach, which we <b>mitigate</b> with MFA for administrators, encryption and role-based access.</p><p>WBS phases: 1.0 Assessment (inventory, costs, vendor selection); 2.0 Design (architecture, security, SLA signing); 3.0 Migration (environment setup, data migration, application changes); 4.0 Testing (performance, security, UAT with registrar staff); 5.0 Cut-over and closure (go-live outside enrollment season, hypercare, lessons learned). I would schedule the critical path so cut-over finishes at least a month before enrollment.</p>",
 rubric:[[10,"Recommends a service and a deployment model and justifies both"],[10,"SLA terms are measurable (availability, response, RPO/RTO, data location, credits, exit)"],[10,"SWOT items are correctly internal or external"],[10,"Two risks with named responses (mitigate, transfer, etc.)"],[10,"Migration broken into sensible phases with a timing consideration"]],
 exp:"A business case ends in a recommendation. Use the module's vocabulary (SLA, SWOT, risk responses, WBS) to show you can connect the topics."}
);
// The forward-pass question reuses the network diagram from IB16.
BANK.find(q=>q.id==="IB37").dia=BANK.find(q=>q.id==="IB16").dia;
BANK.find(q=>q.id==="IB17").dia=BANK.find(q=>q.id==="IB16").dia;
