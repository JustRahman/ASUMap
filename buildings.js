// ASU Building Data - Enhanced with categories, hours, and amenities

const buildings = [
    // TEMPE CAMPUS
    {
        id: 1,
        name: "Hayden Library",
        code: "HAYDNL",
        campus: "tempe",
        category: "library",
        lat: 33.4189,
        lng: -111.9345,
        address: "300 E Orange Mall, Tempe, AZ 85281",
        hours: "Mon-Thu 7am-2am, Fri 7am-9pm, Sat 9am-9pm, Sun 10am-2am",
        departments: ["Library Services", "Study Rooms", "Tech Rentals"],
        amenities: ["wifi", "computers", "printing", "study-rooms", "cafe", "accessible"],
        description: "Main library on Tempe campus with 5 floors of study space."
    },
    {
        id: 2,
        name: "Memorial Union",
        code: "MU",
        campus: "tempe",
        category: "dining",
        lat: 33.4177,
        lng: -111.9346,
        address: "301 E Orange St, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-11pm, Sat-Sun 8am-11pm",
        departments: ["Student Organizations", "ASU Bookstore", "Food Court"],
        amenities: ["wifi", "food", "atm", "accessible", "restrooms"],
        description: "Student union with dining, bookstore, and meeting spaces."
    },
    {
        id: 3,
        name: "Old Main",
        code: "OLDMN",
        campus: "tempe",
        category: "academic",
        lat: 33.4200,
        lng: -111.9340,
        address: "400 E Tyler Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 8am-5pm",
        departments: ["Admissions", "President's Office"],
        amenities: ["wifi", "accessible", "historic"],
        description: "Historic building, home to ASU administration."
    },
    {
        id: 4,
        name: "Fulton Center",
        code: "FULTN",
        campus: "tempe",
        category: "academic",
        lat: 33.4214,
        lng: -111.9393,
        address: "300 E University Dr, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-10pm, Sat 8am-5pm",
        departments: ["Ira A. Fulton Schools of Engineering"],
        amenities: ["wifi", "computers", "accessible", "study-rooms"],
        description: "Engineering school headquarters."
    },
    {
        id: 5,
        name: "Engineering Center G",
        code: "ECG",
        campus: "tempe",
        category: "academic",
        lat: 33.4216,
        lng: -111.9398,
        address: "501 E Tyler Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-10pm",
        departments: ["Computer Science", "Electrical Engineering"],
        amenities: ["wifi", "computers", "labs", "accessible"],
        description: "Computer science and engineering labs."
    },
    {
        id: 6,
        name: "Brickyard",
        code: "BRCKYD",
        campus: "tempe",
        category: "academic",
        lat: 33.4234,
        lng: -111.9395,
        address: "699 S Mill Ave, Tempe, AZ 85281",
        hours: "Mon-Fri 8am-6pm",
        departments: ["EdPlus", "ASU Online"],
        amenities: ["wifi", "accessible"],
        description: "Home to ASU Online and digital learning."
    },
    {
        id: 7,
        name: "Sun Devil Stadium",
        code: "STADUM",
        campus: "tempe",
        category: "athletics",
        lat: 33.4255,
        lng: -111.9325,
        address: "500 E Veterans Way, Tempe, AZ 85281",
        hours: "Event days only",
        departments: ["Athletics", "Football"],
        amenities: ["accessible", "parking", "food"],
        description: "Home of Sun Devil Football, 53,000 seats."
    },
    {
        id: 8,
        name: "Student Services Building",
        code: "SSV",
        campus: "tempe",
        category: "services",
        lat: 33.4178,
        lng: -111.9323,
        address: "1151 S Forest Ave, Tempe, AZ 85281",
        hours: "Mon-Fri 8am-5pm",
        departments: ["Financial Aid", "Registrar", "Advising"],
        amenities: ["wifi", "accessible"],
        description: "One-stop for student administrative services."
    },
    {
        id: 9,
        name: "Coor Hall",
        code: "COOR",
        campus: "tempe",
        category: "academic",
        lat: 33.4195,
        lng: -111.9313,
        address: "976 S Forest Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-10pm",
        departments: ["School of Life Sciences", "Psychology"],
        amenities: ["wifi", "computers", "accessible", "labs"],
        description: "Large academic building with lecture halls."
    },
    {
        id: 10,
        name: "Physical Sciences Building",
        code: "PSH",
        campus: "tempe",
        category: "academic",
        lat: 33.4210,
        lng: -111.9295,
        address: "550 E University Dr, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-10pm",
        departments: ["Physics", "Astronomy"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Physics and astronomy departments."
    },
    {
        id: 11,
        name: "Life Sciences A Wing",
        code: "LSA",
        campus: "tempe",
        category: "academic",
        lat: 33.4196,
        lng: -111.9285,
        address: "427 E Tyler Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Biology", "Microbiology"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Life sciences research and classrooms."
    },
    {
        id: 12,
        name: "Computing Commons",
        code: "CPCOM",
        campus: "tempe",
        category: "library",
        lat: 33.4178,
        lng: -111.9326,
        address: "660 S Mill Ave, Tempe, AZ 85281",
        hours: "Open 24/7",
        departments: ["UTO Help Desk", "Computer Labs"],
        amenities: ["wifi", "computers", "printing", "accessible", "24hr"],
        description: "24/7 computer lab and tech support."
    },
    {
        id: 13,
        name: "Matthews Center",
        code: "MATHW",
        campus: "tempe",
        category: "services",
        lat: 33.4171,
        lng: -111.9337,
        address: "725 S Rural Rd, Tempe, AZ 85281",
        hours: "Mon-Fri 8am-5pm",
        departments: ["Career Services", "Tutoring"],
        amenities: ["wifi", "accessible"],
        description: "Career and student success services."
    },
    {
        id: 14,
        name: "Armstrong Hall",
        code: "ARM",
        campus: "tempe",
        category: "academic",
        lat: 33.4187,
        lng: -111.9280,
        address: "460 E Tyler Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Music", "Dance"],
        amenities: ["wifi", "accessible", "performance"],
        description: "Music and performing arts building."
    },
    {
        id: 15,
        name: "Music Building",
        code: "MUSIC",
        campus: "tempe",
        category: "academic",
        lat: 33.4168,
        lng: -111.9289,
        address: "50 E Gammage Pkwy, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-10pm",
        departments: ["School of Music", "Practice Rooms"],
        amenities: ["wifi", "accessible", "performance"],
        description: "Practice rooms and music classrooms."
    },
    {
        id: 16,
        name: "Gammage Auditorium",
        code: "GAMMA",
        campus: "tempe",
        category: "arts",
        lat: 33.4148,
        lng: -111.9319,
        address: "1200 S Forest Ave, Tempe, AZ 85281",
        hours: "Event hours vary",
        departments: ["ASU Gammage", "Broadway Shows"],
        amenities: ["accessible", "parking", "food"],
        description: "Frank Lloyd Wright designed performing arts venue."
    },
    {
        id: 17,
        name: "Noble Science Library",
        code: "NOBLE",
        campus: "tempe",
        category: "library",
        lat: 33.4205,
        lng: -111.9285,
        address: "871 E University Dr, Tempe, AZ 85281",
        hours: "Mon-Thu 7am-12am, Fri 7am-6pm, Sat-Sun 12pm-6pm",
        departments: ["Science Collections", "Research Help"],
        amenities: ["wifi", "computers", "study-rooms", "accessible"],
        description: "Science and engineering focused library."
    },
    {
        id: 18,
        name: "Goldwater Center",
        code: "GWC",
        campus: "tempe",
        category: "academic",
        lat: 33.4222,
        lng: -111.9341,
        address: "650 E Tyler Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Materials Science", "Engineering Research"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Advanced materials and engineering research."
    },
    {
        id: 19,
        name: "Interdisciplinary Science and Technology Building",
        code: "ISTB",
        campus: "tempe",
        category: "academic",
        lat: 33.4240,
        lng: -111.9318,
        address: "781 E Terrace Rd, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Research Labs", "Graduate Programs"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Cutting-edge research facilities."
    },
    {
        id: 20,
        name: "Biodesign Institute",
        code: "BIOD",
        campus: "tempe",
        category: "academic",
        lat: 33.4249,
        lng: -111.9339,
        address: "727 E Tyler St, Tempe, AZ 85281",
        hours: "Mon-Fri 8am-5pm",
        departments: ["Biodesign Research", "Healthcare Innovation"],
        amenities: ["wifi", "labs", "accessible", "cafe"],
        description: "World-class biomedical research center."
    },
    {
        id: 21,
        name: "Student Recreation Complex",
        code: "SRC",
        campus: "tempe",
        category: "recreation",
        lat: 33.4228,
        lng: -111.9270,
        address: "301 E Orange St, Tempe, AZ 85281",
        hours: "Mon-Fri 6am-11pm, Sat-Sun 8am-8pm",
        departments: ["Fitness Center", "Intramural Sports"],
        amenities: ["gym", "pool", "accessible", "lockers"],
        description: "Main fitness center with pools and courts."
    },
    {
        id: 22,
        name: "Desert Financial Arena",
        code: "ARENA",
        campus: "tempe",
        category: "athletics",
        lat: 33.4265,
        lng: -111.9307,
        address: "600 E Veterans Way, Tempe, AZ 85281",
        hours: "Event days only",
        departments: ["Basketball", "Concerts", "Events"],
        amenities: ["accessible", "parking", "food"],
        description: "Indoor arena for basketball and events."
    },
    {
        id: 23,
        name: "Language and Literature Building",
        code: "LL",
        campus: "tempe",
        category: "academic",
        lat: 33.4182,
        lng: -111.9370,
        address: "851 S Cady Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-10pm",
        departments: ["English", "Languages", "Writing Programs"],
        amenities: ["wifi", "computers", "accessible"],
        description: "Language and literature classrooms."
    },
    {
        id: 24,
        name: "Social Sciences Building",
        code: "SS",
        campus: "tempe",
        category: "academic",
        lat: 33.4192,
        lng: -111.9372,
        address: "951 S Cady Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-10pm",
        departments: ["Sociology", "Political Science"],
        amenities: ["wifi", "accessible"],
        description: "Social sciences departments."
    },
    {
        id: 25,
        name: "West Hall",
        code: "WEST",
        campus: "tempe",
        category: "academic",
        lat: 33.4170,
        lng: -111.9380,
        address: "551 S Cady Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Anthropology", "Geography"],
        amenities: ["wifi", "accessible"],
        description: "Academic classrooms and offices."
    },
    {
        id: 26,
        name: "Hassayampa Academic Village",
        code: "HASSAY",
        campus: "tempe",
        category: "housing",
        lat: 33.4140,
        lng: -111.9370,
        address: "1001 S Myrtle Ave, Tempe, AZ 85281",
        hours: "24/7 (residents)",
        departments: ["Freshman Housing", "Dining Hall"],
        amenities: ["wifi", "food", "laundry", "accessible", "study-rooms"],
        description: "Freshman residence hall with dining."
    },
    {
        id: 27,
        name: "Tooker House",
        code: "TOOKR",
        campus: "tempe",
        category: "housing",
        lat: 33.4247,
        lng: -111.9290,
        address: "1015 S McAllister Ave, Tempe, AZ 85281",
        hours: "24/7 (residents)",
        departments: ["Engineering Housing"],
        amenities: ["wifi", "laundry", "accessible", "study-rooms"],
        description: "Engineering living-learning community."
    },
    {
        id: 28,
        name: "Palo Verde Main",
        code: "PVMN",
        campus: "tempe",
        category: "housing",
        lat: 33.4135,
        lng: -111.9302,
        address: "1001 S Palm Walk, Tempe, AZ 85281",
        hours: "24/7 (residents)",
        departments: ["Upperclassman Housing"],
        amenities: ["wifi", "laundry", "accessible", "pool"],
        description: "Apartment-style housing."
    },
    {
        id: 29,
        name: "Design North Building",
        code: "DSGN",
        campus: "tempe",
        category: "academic",
        lat: 33.4230,
        lng: -111.9359,
        address: "810 S Forest Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-10pm",
        departments: ["Design School", "Architecture"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Design and architecture studios."
    },
    {
        id: 30,
        name: "Bateman Physical Sciences",
        code: "PSF",
        campus: "tempe",
        category: "academic",
        lat: 33.4210,
        lng: -111.9304,
        address: "550 E Tyler Mall, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Chemistry", "Biochemistry"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Chemistry labs and classrooms."
    },

    // DINING OPTIONS - TEMPE
    {
        id: 61,
        name: "Pitchforks Dining",
        code: "PITCH",
        campus: "tempe",
        category: "dining",
        lat: 33.4141,
        lng: -111.9368,
        address: "Hassayampa Academic Village, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm, Sat-Sun 8am-8pm",
        departments: ["All-You-Can-Eat Dining"],
        amenities: ["food", "accessible"],
        description: "Main dining hall, unlimited meal plan."
    },
    {
        id: 62,
        name: "Tooker House Dining",
        code: "TOOKD",
        campus: "tempe",
        category: "dining",
        lat: 33.4245,
        lng: -111.9288,
        address: "Tooker House, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm, Sat-Sun 8am-8pm",
        departments: ["All-You-Can-Eat Dining"],
        amenities: ["food", "accessible"],
        description: "Dining hall at Tooker House."
    },
    {
        id: 63,
        name: "Starbucks - MU",
        code: "SBMU",
        campus: "tempe",
        category: "dining",
        lat: 33.4176,
        lng: -111.9344,
        address: "Memorial Union, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-7pm, Sat-Sun 8am-5pm",
        departments: ["Coffee", "Snacks"],
        amenities: ["food", "wifi", "accessible"],
        description: "Coffee shop in Memorial Union."
    },
    {
        id: 64,
        name: "Chick-fil-A - MU",
        code: "CFAMU",
        campus: "tempe",
        category: "dining",
        lat: 33.4175,
        lng: -111.9348,
        address: "Memorial Union, Tempe, AZ 85281",
        hours: "Mon-Sat 10:30am-8pm",
        departments: ["Fast Food"],
        amenities: ["food", "accessible"],
        description: "Chick-fil-A in Memorial Union."
    },

    // DOWNTOWN PHOENIX CAMPUS
    {
        id: 31,
        name: "Arizona Center",
        code: "AZCT",
        campus: "downtown",
        category: "academic",
        lat: 33.4517,
        lng: -112.0668,
        address: "411 N Central Ave, Phoenix, AZ 85004",
        hours: "Mon-Fri 7am-10pm",
        departments: ["Classrooms", "Student Spaces"],
        amenities: ["wifi", "accessible"],
        description: "Academic building downtown."
    },
    {
        id: 32,
        name: "Cronkite School",
        code: "CRKT",
        campus: "downtown",
        category: "academic",
        lat: 33.4525,
        lng: -112.0666,
        address: "555 N Central Ave, Phoenix, AZ 85004",
        hours: "Mon-Fri 7am-10pm",
        departments: ["Journalism", "Mass Communication"],
        amenities: ["wifi", "computers", "labs", "accessible"],
        description: "Top-ranked journalism school."
    },
    {
        id: 33,
        name: "University Center",
        code: "UCENT",
        campus: "downtown",
        category: "services",
        lat: 33.4518,
        lng: -112.0654,
        address: "411 N Central Ave, Phoenix, AZ 85004",
        hours: "Mon-Fri 8am-6pm",
        departments: ["Student Services", "Advising"],
        amenities: ["wifi", "accessible", "food"],
        description: "Main student services downtown."
    },
    {
        id: 34,
        name: "Health North",
        code: "HLTH",
        campus: "downtown",
        category: "academic",
        lat: 33.4509,
        lng: -112.0700,
        address: "550 N 3rd St, Phoenix, AZ 85004",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Nursing", "Health Innovation"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Nursing and health programs."
    },
    {
        id: 35,
        name: "Arizona Biomedical Collaborative",
        code: "ABC",
        campus: "downtown",
        category: "academic",
        lat: 33.4497,
        lng: -112.0718,
        address: "425 N 5th St, Phoenix, AZ 85004",
        hours: "Mon-Fri 8am-5pm",
        departments: ["Biomedical Research", "Medical Programs"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Biomedical research facility."
    },
    {
        id: 36,
        name: "Mercado",
        code: "MERCD",
        campus: "downtown",
        category: "dining",
        lat: 33.4491,
        lng: -112.0731,
        address: "502 E Monroe St, Phoenix, AZ 85004",
        hours: "Mon-Fri 7am-7pm",
        departments: ["Dining", "Student Spaces"],
        amenities: ["food", "wifi", "accessible"],
        description: "Dining and community space."
    },
    {
        id: 37,
        name: "Post Office Building",
        code: "POST",
        campus: "downtown",
        category: "academic",
        lat: 33.4530,
        lng: -112.0679,
        address: "522 N Central Ave, Phoenix, AZ 85004",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Classrooms", "Offices"],
        amenities: ["wifi", "accessible"],
        description: "Historic building with classrooms."
    },
    {
        id: 38,
        name: "Taylor Place",
        code: "TAYPL",
        campus: "downtown",
        category: "housing",
        lat: 33.4520,
        lng: -112.0650,
        address: "120 E Taylor St, Phoenix, AZ 85004",
        hours: "24/7 (residents)",
        departments: ["Student Housing"],
        amenities: ["wifi", "laundry", "accessible", "gym"],
        description: "Downtown residence hall."
    },
    {
        id: 39,
        name: "Thunderbird School",
        code: "THUND",
        campus: "downtown",
        category: "academic",
        lat: 33.4533,
        lng: -112.0670,
        address: "401 N 1st St, Phoenix, AZ 85004",
        hours: "Mon-Fri 8am-6pm",
        departments: ["Global Management", "MBA Programs"],
        amenities: ["wifi", "accessible"],
        description: "Global management school."
    },
    {
        id: 40,
        name: "Beus Center for Law",
        code: "BEUS",
        campus: "downtown",
        category: "academic",
        lat: 33.4506,
        lng: -112.0658,
        address: "111 E Taylor St, Phoenix, AZ 85004",
        hours: "Mon-Fri 7am-10pm",
        departments: ["Sandra Day O'Connor College of Law"],
        amenities: ["wifi", "computers", "accessible", "study-rooms"],
        description: "Law school building."
    },
    {
        id: 65,
        name: "Downtown Phoenix Library",
        code: "DWLIB",
        campus: "downtown",
        category: "library",
        lat: 33.4510,
        lng: -112.0665,
        address: "411 N Central Ave, Phoenix, AZ 85004",
        hours: "Mon-Thu 7am-11pm, Fri 7am-6pm, Sat-Sun 10am-6pm",
        departments: ["Study Spaces", "Research Help"],
        amenities: ["wifi", "computers", "study-rooms", "accessible"],
        description: "Downtown campus library."
    },
    {
        id: 66,
        name: "Sun Devil Fitness Center - Downtown",
        code: "SDFCD",
        campus: "downtown",
        category: "recreation",
        lat: 33.4512,
        lng: -112.0648,
        address: "411 N Central Ave, Phoenix, AZ 85004",
        hours: "Mon-Fri 6am-10pm, Sat-Sun 8am-6pm",
        departments: ["Fitness Center"],
        amenities: ["gym", "accessible", "lockers"],
        description: "Downtown fitness center."
    },

    // POLYTECHNIC CAMPUS
    {
        id: 41,
        name: "Peralta Hall",
        code: "PRLT",
        campus: "poly",
        category: "academic",
        lat: 33.3062,
        lng: -111.6808,
        address: "7001 E Williams Field Rd, Mesa, AZ 85212",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Technology", "Engineering"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Technology and engineering building."
    },
    {
        id: 42,
        name: "Santan Hall",
        code: "SANTN",
        campus: "poly",
        category: "academic",
        lat: 33.3055,
        lng: -111.6818,
        address: "7001 E Williams Field Rd, Mesa, AZ 85212",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Classrooms", "Offices"],
        amenities: ["wifi", "accessible"],
        description: "Academic classrooms."
    },
    {
        id: 43,
        name: "Wanner Hall",
        code: "WANNR",
        campus: "poly",
        category: "academic",
        lat: 33.3068,
        lng: -111.6800,
        address: "7001 E Williams Field Rd, Mesa, AZ 85212",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Aviation", "Flight Simulation"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Aviation program facilities."
    },
    {
        id: 44,
        name: "Sutton Hall",
        code: "SUTTN",
        campus: "poly",
        category: "services",
        lat: 33.3045,
        lng: -111.6805,
        address: "7001 E Williams Field Rd, Mesa, AZ 85212",
        hours: "Mon-Fri 8am-5pm",
        departments: ["Student Services", "Advising"],
        amenities: ["wifi", "accessible"],
        description: "Student services at Poly."
    },
    {
        id: 45,
        name: "Simulator Building",
        code: "SIM",
        campus: "poly",
        category: "academic",
        lat: 33.3070,
        lng: -111.6780,
        address: "7001 E Williams Field Rd, Mesa, AZ 85212",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Flight Simulators", "Aviation Training"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Flight simulator training facility."
    },
    {
        id: 46,
        name: "Polytechnic Library",
        code: "PLIB",
        campus: "poly",
        category: "library",
        lat: 33.3050,
        lng: -111.6820,
        address: "7001 E Williams Field Rd, Mesa, AZ 85212",
        hours: "Mon-Thu 7am-10pm, Fri 7am-5pm, Sat-Sun 12pm-5pm",
        departments: ["Library Services", "Study Rooms"],
        amenities: ["wifi", "computers", "study-rooms", "accessible"],
        description: "Polytechnic campus library."
    },
    {
        id: 47,
        name: "Cooley Ballpark",
        code: "COOLY",
        campus: "poly",
        category: "athletics",
        lat: 33.3025,
        lng: -111.6795,
        address: "7001 E Williams Field Rd, Mesa, AZ 85212",
        hours: "Event days only",
        departments: ["Baseball"],
        amenities: ["accessible", "parking"],
        description: "Baseball stadium."
    },
    {
        id: 48,
        name: "Student Union (Poly)",
        code: "SUNPOLY",
        campus: "poly",
        category: "dining",
        lat: 33.3060,
        lng: -111.6825,
        address: "7001 E Williams Field Rd, Mesa, AZ 85212",
        hours: "Mon-Fri 7am-7pm",
        departments: ["Dining", "Student Organizations"],
        amenities: ["food", "wifi", "accessible"],
        description: "Poly student union and dining."
    },
    {
        id: 67,
        name: "Sun Devil Fitness Center - Poly",
        code: "SDFCP",
        campus: "poly",
        category: "recreation",
        lat: 33.3048,
        lng: -111.6815,
        address: "7001 E Williams Field Rd, Mesa, AZ 85212",
        hours: "Mon-Fri 6am-10pm, Sat-Sun 8am-6pm",
        departments: ["Fitness Center"],
        amenities: ["gym", "accessible", "lockers"],
        description: "Poly fitness center."
    },

    // WEST CAMPUS
    {
        id: 49,
        name: "Fletcher Library",
        code: "FLETCH",
        campus: "west",
        category: "library",
        lat: 33.6095,
        lng: -112.1595,
        address: "4701 W Thunderbird Rd, Glendale, AZ 85306",
        hours: "Mon-Thu 7am-10pm, Fri 7am-5pm, Sat-Sun 12pm-5pm",
        departments: ["Library Services", "Study Rooms"],
        amenities: ["wifi", "computers", "study-rooms", "accessible", "printing"],
        description: "West campus main library."
    },
    {
        id: 50,
        name: "Faculty and Administration Building",
        code: "FAB",
        campus: "west",
        category: "services",
        lat: 33.6085,
        lng: -112.1600,
        address: "4701 W Thunderbird Rd, Glendale, AZ 85306",
        hours: "Mon-Fri 8am-5pm",
        departments: ["Administration", "Faculty Offices"],
        amenities: ["wifi", "accessible"],
        description: "Administrative offices."
    },
    {
        id: 51,
        name: "Kiva Lecture Hall",
        code: "KIVA",
        campus: "west",
        category: "academic",
        lat: 33.6080,
        lng: -112.1585,
        address: "4701 W Thunderbird Rd, Glendale, AZ 85306",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Large Lectures"],
        amenities: ["wifi", "accessible"],
        description: "Large lecture auditorium."
    },
    {
        id: 52,
        name: "University Center Building",
        code: "UCB",
        campus: "west",
        category: "dining",
        lat: 33.6090,
        lng: -112.1605,
        address: "4701 W Thunderbird Rd, Glendale, AZ 85306",
        hours: "Mon-Fri 7am-7pm",
        departments: ["Dining", "Student Services"],
        amenities: ["food", "wifi", "accessible"],
        description: "Dining and student services."
    },
    {
        id: 53,
        name: "Sun Devil Fitness Center West",
        code: "SDFCW",
        campus: "west",
        category: "recreation",
        lat: 33.6078,
        lng: -112.1610,
        address: "4701 W Thunderbird Rd, Glendale, AZ 85306",
        hours: "Mon-Fri 6am-10pm, Sat-Sun 8am-6pm",
        departments: ["Fitness Center"],
        amenities: ["gym", "accessible", "lockers", "pool"],
        description: "West campus fitness center with pool."
    },
    {
        id: 54,
        name: "Las Casas Residence Hall",
        code: "LSCAS",
        campus: "west",
        category: "housing",
        lat: 33.6100,
        lng: -112.1575,
        address: "4701 W Thunderbird Rd, Glendale, AZ 85306",
        hours: "24/7 (residents)",
        departments: ["Student Housing"],
        amenities: ["wifi", "laundry", "accessible"],
        description: "West campus housing."
    },
    {
        id: 55,
        name: "CISA Building",
        code: "CISA",
        campus: "west",
        category: "academic",
        lat: 33.6070,
        lng: -112.1590,
        address: "4701 W Thunderbird Rd, Glendale, AZ 85306",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Interdisciplinary Arts"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Arts and sciences building."
    },

    // Additional buildings
    {
        id: 56,
        name: "Wrigley Hall",
        code: "WGLY",
        campus: "tempe",
        category: "academic",
        lat: 33.4185,
        lng: -111.9358,
        address: "871 S Mill Ave, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Sustainability", "Global Studies"],
        amenities: ["wifi", "accessible"],
        description: "Sustainability and global studies."
    },
    {
        id: 57,
        name: "Durham Hall",
        code: "DURH",
        campus: "tempe",
        category: "academic",
        lat: 33.4197,
        lng: -111.9350,
        address: "770 S Rural Rd, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Herberger Institute"],
        amenities: ["wifi", "accessible"],
        description: "Arts and design building."
    },
    {
        id: 58,
        name: "Art Building",
        code: "ART",
        campus: "tempe",
        category: "arts",
        lat: 33.4175,
        lng: -111.9305,
        address: "51 E 10th St, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Fine Arts", "Galleries"],
        amenities: ["wifi", "accessible"],
        description: "Art studios and galleries."
    },
    {
        id: 59,
        name: "Farmer Building",
        code: "FARM",
        campus: "tempe",
        category: "academic",
        lat: 33.4163,
        lng: -111.9345,
        address: "699 S Mill Ave, Tempe, AZ 85281",
        hours: "Mon-Fri 8am-5pm",
        departments: ["W. P. Carey School of Business"],
        amenities: ["wifi", "accessible"],
        description: "Business school building."
    },
    {
        id: 60,
        name: "Discovery Hall",
        code: "DISCV",
        campus: "tempe",
        category: "academic",
        lat: 33.4200,
        lng: -111.9268,
        address: "781 E Terrace Rd, Tempe, AZ 85281",
        hours: "Mon-Fri 7am-9pm",
        departments: ["Research", "Graduate Programs"],
        amenities: ["wifi", "labs", "accessible"],
        description: "Research facilities."
    },
    {
        id: 68,
        name: "Health Services",
        code: "HEALTH",
        campus: "tempe",
        category: "services",
        lat: 33.4165,
        lng: -111.9355,
        address: "451 E Van Buren St, Tempe, AZ 85281",
        hours: "Mon-Fri 8am-5pm",
        departments: ["Student Health", "Counseling"],
        amenities: ["accessible"],
        description: "Student health and counseling services."
    },
    {
        id: 69,
        name: "Sun Devil Welcome Center",
        code: "WELCOME",
        campus: "tempe",
        category: "services",
        lat: 33.4158,
        lng: -111.9330,
        address: "1180 S Forest Ave, Tempe, AZ 85281",
        hours: "Mon-Fri 9am-5pm, Sat 10am-2pm",
        departments: ["Campus Tours", "Visitor Services"],
        amenities: ["wifi", "accessible", "parking"],
        description: "Visitor center and campus tours."
    }
];

// Campus center coordinates for zooming
const campusCenters = {
    tempe: { lat: 33.4195, lng: -111.9330, zoom: 16 },
    downtown: { lat: 33.4515, lng: -112.0680, zoom: 16 },
    poly: { lat: 33.3055, lng: -111.6805, zoom: 16 },
    west: { lat: 33.6085, lng: -112.1595, zoom: 16 },
    all: { lat: 33.43, lng: -111.93, zoom: 11 }
};

// Category definitions with icons and labels
const categories = {
    academic: { label: "Academic", icon: "📚" },
    library: { label: "Library", icon: "📖" },
    dining: { label: "Dining", icon: "🍽️" },
    housing: { label: "Housing", icon: "🏠" },
    recreation: { label: "Recreation", icon: "🏋️" },
    athletics: { label: "Athletics", icon: "🏟️" },
    services: { label: "Services", icon: "🎓" },
    arts: { label: "Arts", icon: "🎨" }
};

// Amenity icons
const amenityIcons = {
    wifi: "📶",
    food: "🍴",
    cafe: "☕",
    computers: "💻",
    printing: "🖨️",
    "study-rooms": "📝",
    accessible: "♿",
    parking: "🅿️",
    gym: "🏋️",
    pool: "🏊",
    laundry: "🧺",
    atm: "💵",
    restrooms: "🚻",
    labs: "🔬",
    performance: "🎭",
    lockers: "🔐",
    historic: "🏛️",
    "24hr": "🕐"
};

// ============ BUSYNESS DATA ============
// Busyness levels by hour (0-23) for each day of week (0=Sunday, 6=Saturday)
// Values: 1=Empty, 2=Quiet, 3=Moderate, 4=Busy, 5=Very Busy
const busynessPatterns = {
    library: {
        weekday: [1,1,1,1,1,1,1,2,3,4,4,4,4,4,4,4,5,5,5,5,4,4,3,2],
        weekend: [1,1,1,1,1,1,1,1,1,2,3,3,4,4,4,4,4,3,3,2,2,1,1,1]
    },
    dining: {
        weekday: [1,1,1,1,1,1,1,3,4,3,2,4,5,4,2,2,3,5,5,4,3,2,1,1],
        weekend: [1,1,1,1,1,1,1,1,2,3,4,4,4,3,2,2,3,4,4,3,2,1,1,1]
    },
    recreation: {
        weekday: [1,1,1,1,1,1,3,4,4,3,2,3,4,3,2,3,4,5,5,4,3,2,1,1],
        weekend: [1,1,1,1,1,1,1,1,2,3,4,4,4,4,3,3,3,2,2,1,1,1,1,1]
    },
    academic: {
        weekday: [1,1,1,1,1,1,1,2,4,5,5,4,3,4,5,4,3,2,2,1,1,1,1,1],
        weekend: [1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1]
    },
    default: {
        weekday: [1,1,1,1,1,1,1,2,3,4,4,4,3,4,4,4,3,3,2,2,1,1,1,1],
        weekend: [1,1,1,1,1,1,1,1,2,2,3,3,3,3,2,2,2,2,1,1,1,1,1,1]
    }
};

const busynessLabels = {
    1: { label: "Empty", color: "#22c55e", bgColor: "rgba(34, 197, 94, 0.15)" },
    2: { label: "Quiet", color: "#84cc16", bgColor: "rgba(132, 204, 22, 0.15)" },
    3: { label: "Moderate", color: "#eab308", bgColor: "rgba(234, 179, 8, 0.15)" },
    4: { label: "Busy", color: "#f97316", bgColor: "rgba(249, 115, 22, 0.15)" },
    5: { label: "Very Busy", color: "#ef4444", bgColor: "rgba(239, 68, 68, 0.15)" }
};

// ============ STUDY SPOT DATA ============
const studySpotData = {
    1: { // Hayden Library
        noiseLevel: "quiet",
        outlets: "many",
        seating: ["desks", "couches", "group-tables"],
        naturalLight: true,
        reservable: true,
        capacity: "large",
        bestFor: ["solo-study", "group-work", "research"]
    },
    12: { // Computing Commons
        noiseLevel: "moderate",
        outlets: "many",
        seating: ["desks", "computers"],
        naturalLight: false,
        reservable: false,
        capacity: "large",
        bestFor: ["computer-work", "printing", "late-night"]
    },
    17: { // Noble Science Library
        noiseLevel: "silent",
        outlets: "many",
        seating: ["desks", "study-rooms"],
        naturalLight: true,
        reservable: true,
        capacity: "medium",
        bestFor: ["solo-study", "research", "stem"]
    },
    2: { // Memorial Union
        noiseLevel: "social",
        outlets: "some",
        seating: ["couches", "group-tables", "outdoor"],
        naturalLight: true,
        reservable: false,
        capacity: "large",
        bestFor: ["group-work", "casual-study", "meetings"]
    },
    9: { // Coor Hall
        noiseLevel: "moderate",
        outlets: "some",
        seating: ["desks", "benches"],
        naturalLight: true,
        reservable: false,
        capacity: "medium",
        bestFor: ["between-classes", "quick-study"]
    },
    46: { // Polytechnic Library
        noiseLevel: "quiet",
        outlets: "many",
        seating: ["desks", "study-rooms", "couches"],
        naturalLight: true,
        reservable: true,
        capacity: "medium",
        bestFor: ["solo-study", "group-work"]
    },
    49: { // Fletcher Library
        noiseLevel: "quiet",
        outlets: "many",
        seating: ["desks", "study-rooms"],
        naturalLight: true,
        reservable: true,
        capacity: "medium",
        bestFor: ["solo-study", "research"]
    },
    65: { // Downtown Phoenix Library
        noiseLevel: "quiet",
        outlets: "many",
        seating: ["desks", "study-rooms", "couches"],
        naturalLight: true,
        reservable: true,
        capacity: "medium",
        bestFor: ["solo-study", "group-work"]
    },
    20: { // Biodesign Institute
        noiseLevel: "silent",
        outlets: "some",
        seating: ["desks", "lounge"],
        naturalLight: true,
        reservable: false,
        capacity: "small",
        bestFor: ["research", "solo-study"]
    },
    4: { // Fulton Center
        noiseLevel: "moderate",
        outlets: "many",
        seating: ["desks", "group-tables", "lounge"],
        naturalLight: true,
        reservable: true,
        capacity: "large",
        bestFor: ["engineering", "group-work", "computer-work"]
    }
};

const studyFilters = {
    noiseLevel: [
        { id: "silent", label: "Silent", icon: "volumeX" },
        { id: "quiet", label: "Quiet", icon: "volume1" },
        { id: "moderate", label: "Moderate", icon: "volume2" },
        { id: "social", label: "Social/Collaborative", icon: "users" }
    ],
    outlets: [
        { id: "many", label: "Many Outlets" },
        { id: "some", label: "Some Outlets" },
        { id: "few", label: "Few Outlets" }
    ],
    seating: [
        { id: "desks", label: "Desks" },
        { id: "couches", label: "Couches" },
        { id: "group-tables", label: "Group Tables" },
        { id: "outdoor", label: "Outdoor" },
        { id: "computers", label: "Computer Stations" }
    ],
    features: [
        { id: "naturalLight", label: "Natural Light" },
        { id: "reservable", label: "Reservable Rooms" },
        { id: "24hr", label: "Open 24/7" }
    ]
};

// ============ FLOOR PLANS DATA ============
const floorPlansData = {
    1: { // Hayden Library
        name: "Hayden Library",
        floors: [
            {
                floor: "B",
                name: "Basement",
                rooms: ["B01", "B02", "B03", "B04"],
                features: ["Quiet Study", "Archives"]
            },
            {
                floor: "1",
                name: "First Floor",
                rooms: ["101", "102", "103", "104", "105"],
                features: ["Main Entrance", "Help Desk", "Cafe", "Computers"]
            },
            {
                floor: "2",
                name: "Second Floor",
                rooms: ["201", "202", "203", "204", "205", "206"],
                features: ["Study Rooms", "Group Study", "Printers"]
            },
            {
                floor: "3",
                name: "Third Floor",
                rooms: ["301", "302", "303", "304"],
                features: ["Silent Study", "Research Help"]
            },
            {
                floor: "4",
                name: "Fourth Floor",
                rooms: ["401", "402", "403", "404"],
                features: ["Special Collections", "Quiet Zone"]
            },
            {
                floor: "5",
                name: "Fifth Floor",
                rooms: ["501", "502", "503"],
                features: ["Graduate Study", "Silent Zone"]
            }
        ]
    },
    2: { // Memorial Union
        name: "Memorial Union",
        floors: [
            {
                floor: "1",
                name: "First Floor",
                rooms: ["100", "101", "102", "103"],
                features: ["Food Court", "Bookstore", "Info Desk"]
            },
            {
                floor: "2",
                name: "Second Floor",
                rooms: ["200", "201", "202", "203", "204"],
                features: ["Meeting Rooms", "Student Orgs", "Lounge"]
            },
            {
                floor: "3",
                name: "Third Floor",
                rooms: ["300", "301", "302"],
                features: ["Ballroom", "Event Space"]
            }
        ]
    },
    9: { // Coor Hall
        name: "Coor Hall",
        floors: [
            {
                floor: "1",
                name: "First Floor",
                rooms: ["100", "105", "110", "115", "120"],
                features: ["Main Entrance", "Lecture Halls"]
            },
            {
                floor: "2",
                name: "Second Floor",
                rooms: ["200", "205", "210", "215", "220", "225"],
                features: ["Classrooms", "Faculty Offices"]
            },
            {
                floor: "3",
                name: "Third Floor",
                rooms: ["300", "305", "310", "315", "320"],
                features: ["Labs", "Research"]
            },
            {
                floor: "4",
                name: "Fourth Floor",
                rooms: ["400", "405", "410", "415"],
                features: ["Faculty Offices", "Conference Rooms"]
            },
            {
                floor: "5",
                name: "Fifth Floor",
                rooms: ["500", "505", "510"],
                features: ["Department Offices"]
            }
        ]
    },
    4: { // Fulton Center
        name: "Fulton Center",
        floors: [
            {
                floor: "1",
                name: "First Floor",
                rooms: ["100", "101", "102", "103"],
                features: ["Lobby", "Advising", "Career Center"]
            },
            {
                floor: "2",
                name: "Second Floor",
                rooms: ["200", "201", "202", "203", "204"],
                features: ["Classrooms", "Study Lounge"]
            },
            {
                floor: "3",
                name: "Third Floor",
                rooms: ["300", "301", "302", "303"],
                features: ["Labs", "Project Rooms"]
            }
        ]
    },
    32: { // Cronkite School
        name: "Cronkite School",
        floors: [
            {
                floor: "1",
                name: "First Floor",
                rooms: ["100", "101", "102"],
                features: ["Newsroom", "Studios", "Main Entrance"]
            },
            {
                floor: "2",
                name: "Second Floor",
                rooms: ["200", "201", "202", "203"],
                features: ["Edit Bays", "Classrooms"]
            },
            {
                floor: "3",
                name: "Third Floor",
                rooms: ["300", "301", "302"],
                features: ["Faculty Offices", "Conference Rooms"]
            }
        ]
    }
};

// ============ SAMPLE SCHEDULE DATA ============
const sampleSchedule = [
    {
        id: 1001,
        name: "CSE 110 - Intro to Programming",
        buildingId: 5, // ECG
        buildingName: "Engineering Center G",
        buildingCode: "ECG",
        room: "205",
        days: [1, 3, 5], // Mon, Wed, Fri
        startTime: "09:00",
        endTime: "09:50"
    },
    {
        id: 1002,
        name: "MAT 265 - Calculus I",
        buildingId: 9, // Coor Hall
        buildingName: "Coor Hall",
        buildingCode: "COOR",
        room: "120",
        days: [2, 4], // Tue, Thu
        startTime: "10:30",
        endTime: "11:45"
    },
    {
        id: 1003,
        name: "ENG 101 - First-Year Composition",
        buildingId: 23, // Language and Literature
        buildingName: "Language and Literature Building",
        buildingCode: "LL",
        room: "302",
        days: [1, 3, 5], // Mon, Wed, Fri
        startTime: "13:00",
        endTime: "13:50"
    },
    {
        id: 1004,
        name: "PHY 121 - Physics I",
        buildingId: 10, // Physical Sciences
        buildingName: "Physical Sciences Building",
        buildingCode: "PSH",
        room: "150",
        days: [2, 4], // Tue, Thu
        startTime: "14:00",
        endTime: "15:15"
    },
    {
        id: 1005,
        name: "CSE 205 - Data Structures",
        buildingId: 4, // Fulton Center
        buildingName: "Fulton Center",
        buildingCode: "FULTN",
        room: "101",
        days: [1, 3, 5], // Mon, Wed, Fri
        startTime: "15:00",
        endTime: "15:50"
    }
];

// ============ CROWDSOURCED BUSYNESS DATA ============
// Sample crowdsourced reports to seed the app
const sampleBusynessReports = {
    1: [ // Hayden Library
        { level: 4, timestamp: Date.now() - 1000 * 60 * 15, reporter: "student" },
        { level: 4, timestamp: Date.now() - 1000 * 60 * 25, reporter: "student" },
        { level: 5, timestamp: Date.now() - 1000 * 60 * 40, reporter: "student" }
    ],
    2: [ // Memorial Union
        { level: 3, timestamp: Date.now() - 1000 * 60 * 10, reporter: "student" },
        { level: 4, timestamp: Date.now() - 1000 * 60 * 30, reporter: "student" }
    ],
    21: [ // SRC
        { level: 5, timestamp: Date.now() - 1000 * 60 * 5, reporter: "student" },
        { level: 5, timestamp: Date.now() - 1000 * 60 * 20, reporter: "student" },
        { level: 4, timestamp: Date.now() - 1000 * 60 * 35, reporter: "student" }
    ],
    12: [ // Computing Commons
        { level: 3, timestamp: Date.now() - 1000 * 60 * 12, reporter: "student" }
    ]
};

// ============ COMMENTS DATA (localStorage based) ============
// Sample comments to seed the app
const sampleComments = {
    1: [ // Hayden Library
        {
            id: "c1",
            author: "SunDevil2024",
            text: "5th floor is the quietest spot on campus! Perfect for finals week.",
            rating: 5,
            date: "2024-01-10",
            helpful: 24,
            tags: ["study-tip", "quiet"]
        },
        {
            id: "c2",
            author: "EngineeringMajor",
            text: "The basement gets really cold, bring a jacket!",
            rating: 4,
            date: "2024-01-08",
            helpful: 18,
            tags: ["tip"]
        },
        {
            id: "c3",
            author: "FreshmanTip",
            text: "Study rooms on 2nd floor can be reserved online. Book early during midterms!",
            rating: 5,
            date: "2024-01-05",
            helpful: 31,
            tags: ["study-tip", "reservation"]
        }
    ],
    2: [ // Memorial Union
        {
            id: "c4",
            author: "HungryDevil",
            text: "Chick-fil-A line is shortest around 2pm. Avoid noon!",
            rating: 4,
            date: "2024-01-12",
            helpful: 42,
            tags: ["food-tip"]
        },
        {
            id: "c5",
            author: "ClubPresident",
            text: "Great meeting rooms on the 2nd floor. Reserve through Sun Devil Sync.",
            rating: 5,
            date: "2024-01-09",
            helpful: 15,
            tags: ["tip", "meetings"]
        }
    ],
    12: [ // Computing Commons
        {
            id: "c6",
            author: "NightOwl",
            text: "Best place for all-nighters! Open 24/7 and has coffee nearby.",
            rating: 5,
            date: "2024-01-11",
            helpful: 28,
            tags: ["late-night", "study-tip"]
        }
    ],
    21: [ // Student Recreation Complex
        {
            id: "c7",
            author: "FitDevil",
            text: "Go before 7am or after 8pm to avoid crowds. Mornings are best!",
            rating: 4,
            date: "2024-01-13",
            helpful: 35,
            tags: ["tip", "gym"]
        }
    ]
};
