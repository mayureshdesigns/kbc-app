export interface Contestant {
  id: number;
  name: string;
  winnings: number;
  season: number;
  year: number;
  episode: number;
  occupation: string;
  city: string;
  lifelinesUsed: string[];
  questionsAnswered: number;
}

export interface Season {
  number: number;
  year: string;
  host: string;
  episodes: number;
  totalPrizeMoney: number;
  topWinner: string;
  topPrize: number;
  premiereDate: string;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
  category: string;
  difficulty: string;
  prizeLevel: string;
  season: number;
  episode: number;
  year: number;
  timesAsked: number;
}

export interface Host {
  name: string;
  seasons: number[];
  yearsActive: string;
  totalEpisodesHosted: number;
  image: string;
}

// Seasons 9-15 data
export const seasons: Season[] = [
  { number: 9, year: "2017", host: "Amitabh Bachchan", episodes: 85, totalPrizeMoney: 480000000, topWinner: "Anamika Majumdar", topPrize: 10000000, premiereDate: "Aug 28, 2017" },
  { number: 10, year: "2018", host: "Amitabh Bachchan", episodes: 90, totalPrizeMoney: 520000000, topWinner: "Binita Jain", topPrize: 10000000, premiereDate: "Sep 3, 2018" },
  { number: 11, year: "2019", host: "Amitabh Bachchan", episodes: 80, totalPrizeMoney: 620000000, topWinner: "Sanoj Raj", topPrize: 10000000, premiereDate: "Aug 19, 2019" },
  { number: 12, year: "2020", host: "Amitabh Bachchan", episodes: 75, totalPrizeMoney: 450000000, topWinner: "Nazia Nasim", topPrize: 10000000, premiereDate: "Sep 28, 2020" },
  { number: 13, year: "2021", host: "Amitabh Bachchan", episodes: 88, totalPrizeMoney: 980000000, topWinner: "Himani Bundela", topPrize: 10000000, premiereDate: "Aug 23, 2021" },
  { number: 14, year: "2022", host: "Amitabh Bachchan", episodes: 82, totalPrizeMoney: 550000000, topWinner: "Kavita Chawla", topPrize: 10000000, premiereDate: "Aug 7, 2022" },
  { number: 15, year: "2023", host: "Amitabh Bachchan", episodes: 78, totalPrizeMoney: 500000000, topWinner: "Jaskaran Singh", topPrize: 10000000, premiereDate: "Aug 14, 2023" },
];

// ---------- CONTESTANTS (verified real winners only — ₹25L+ crorepatis from public records) ----------
export const contestants: Contestant[] = [
  // ===== SEASON 9 (2017) =====
  { id: 1, name: "Anamika Majumdar", winnings: 10000000, season: 9, year: 2017, episode: 27, occupation: "NGO Worker", city: "Jamshedpur", lifelinesUsed: ["50:50", "Phone a Friend", "Audience Poll"], questionsAnswered: 15 },
  { id: 2, name: "Biresh Choudhary", winnings: 5000000, season: 9, year: 2017, episode: 14, occupation: "Not Available", city: "Not Available", lifelinesUsed: ["50:50", "Audience Poll"], questionsAnswered: 12 },
  { id: 3, name: "Meenakshi Jain", winnings: 5000000, season: 9, year: 2017, episode: 45, occupation: "Not Available", city: "Not Available", lifelinesUsed: ["50:50", "Phone a Friend"], questionsAnswered: 12 },
  { id: 4, name: "Yogesh Sharma", winnings: 2500000, season: 9, year: 2017, episode: 55, occupation: "Not Available", city: "Rajasthan", lifelinesUsed: ["50:50", "Audience Poll"], questionsAnswered: 11 },

  // ===== SEASON 10 (2018) =====
  { id: 5, name: "Binita Jain", winnings: 10000000, season: 10, year: 2018, episode: 35, occupation: "Homemaker", city: "Guwahati", lifelinesUsed: ["50:50", "Ask the Expert"], questionsAnswered: 13 },

  // ===== SEASON 11 (2019) =====
  { id: 6, name: "Sanoj Raj", winnings: 10000000, season: 11, year: 2019, episode: 1, occupation: "Railway Aspirant", city: "Jehanabad", lifelinesUsed: ["50:50", "Audience Poll", "Flip the Question"], questionsAnswered: 13 },
  { id: 7, name: "Babita Tade", winnings: 10000000, season: 11, year: 2019, episode: 35, occupation: "Not Available", city: "Amravati", lifelinesUsed: ["50:50", "Audience Poll", "Ask the Expert"], questionsAnswered: 13 },
  { id: 8, name: "Ajit Kumar", winnings: 10000000, season: 11, year: 2019, episode: 50, occupation: "Not Available", city: "Hajipur", lifelinesUsed: ["50:50", "Audience Poll"], questionsAnswered: 13 },
  { id: 9, name: "Gautam Kumar Jha", winnings: 10000000, season: 11, year: 2019, episode: 65, occupation: "Teacher", city: "Madhubani", lifelinesUsed: ["50:50", "Ask the Expert"], questionsAnswered: 13 },

  // ===== SEASON 12 (2020) =====
  { id: 10, name: "Nazia Nasim", winnings: 10000000, season: 12, year: 2020, episode: 22, occupation: "Not Available", city: "New Delhi", lifelinesUsed: ["50:50", "Video Call a Friend"], questionsAnswered: 13 },
  { id: 11, name: "Mohita Sharma", winnings: 10000000, season: 12, year: 2020, episode: 38, occupation: "IPS Officer", city: "Kangra", lifelinesUsed: ["50:50", "Video Call a Friend", "Ask the Expert"], questionsAnswered: 13 },
  { id: 12, name: "Dr. Anupa Das", winnings: 10000000, season: 12, year: 2020, episode: 52, occupation: "Doctor", city: "Bastar", lifelinesUsed: ["50:50", "Ask the Expert"], questionsAnswered: 13 },
  { id: 13, name: "Dr. Neha Shah", winnings: 10000000, season: 12, year: 2020, episode: 60, occupation: "Doctor", city: "Not Available", lifelinesUsed: ["50:50", "Audience Poll"], questionsAnswered: 13 },

  // ===== SEASON 13 (2021) =====
  { id: 14, name: "Himani Bundela", winnings: 10000000, season: 13, year: 2021, episode: 6, occupation: "Teacher", city: "Agra", lifelinesUsed: ["50:50", "Ask the Expert", "Audience Poll"], questionsAnswered: 15 },
  { id: 15, name: "Sahil Ahirwar", winnings: 10000000, season: 13, year: 2021, episode: 30, occupation: "UPSC Aspirant", city: "Chhatarpur", lifelinesUsed: ["50:50", "Phone a Friend", "Ask the Expert"], questionsAnswered: 13 },
  { id: 16, name: "Geeta Singh Gaur", winnings: 10000000, season: 13, year: 2021, episode: 55, occupation: "Homemaker", city: "Rajasthan", lifelinesUsed: ["50:50", "Audience Poll"], questionsAnswered: 13 },

  // ===== SEASON 14 (2022) =====
  { id: 17, name: "Kavita Chawla", winnings: 10000000, season: 14, year: 2022, episode: 18, occupation: "Not Available", city: "Kolhapur", lifelinesUsed: ["50:50", "Audience Poll", "Ask the Expert"], questionsAnswered: 13 },
  { id: 18, name: "Shashwat Goel", winnings: 10000000, season: 14, year: 2022, episode: 45, occupation: "Not Available", city: "New Delhi", lifelinesUsed: ["50:50", "Audience Poll"], questionsAnswered: 13 },

  // ===== SEASON 15 (2023) =====
  { id: 19, name: "Jaskaran Singh", winnings: 10000000, season: 15, year: 2023, episode: 30, occupation: "Not Available", city: "Punjab", lifelinesUsed: ["50:50", "Audience Poll"], questionsAnswered: 13 },
  { id: 20, name: "Jasneel Kumar", winnings: 10000000, season: 15, year: 2023, episode: 55, occupation: "Not Available", city: "Azamgarh", lifelinesUsed: ["50:50", "Ask the Expert"], questionsAnswered: 13 },
];

// ---------- QUESTIONS (comprehensive per season) ----------
export const questions: Question[] = [
  // ===========================
  // SEASON 9 (2017) — 25 questions
  // ===========================
  { id: 1, text: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correctAnswer: "Mars", category: "Science", difficulty: "Easy", prizeLevel: "₹5,000", season: 9, episode: 1, year: 2017, timesAsked: 4 },
  { id: 2, text: "Who wrote the Indian national anthem 'Jana Gana Mana'?", options: ["Bankim Chandra", "Rabindranath Tagore", "Sarojini Naidu", "Mahatma Gandhi"], correctAnswer: "Rabindranath Tagore", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹10,000", season: 9, episode: 1, year: 2017, timesAsked: 6 },
  { id: 3, text: "The Tropic of Cancer does not pass through which Indian state?", options: ["Rajasthan", "Madhya Pradesh", "Odisha", "West Bengal"], correctAnswer: "Odisha", category: "Geography", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 9, episode: 5, year: 2017, timesAsked: 2 },
  { id: 4, text: "Which Mughal emperor built the Taj Mahal?", options: ["Akbar", "Jahangir", "Shah Jahan", "Aurangzeb"], correctAnswer: "Shah Jahan", category: "History", difficulty: "Easy", prizeLevel: "₹10,000", season: 9, episode: 10, year: 2017, timesAsked: 5 },
  { id: 5, text: "What is the chemical symbol for Gold?", options: ["Ag", "Au", "Go", "Gd"], correctAnswer: "Au", category: "Science", difficulty: "Easy", prizeLevel: "₹20,000", season: 9, episode: 15, year: 2017, timesAsked: 3 },
  { id: 6, text: "Who was the first woman Prime Minister of India?", options: ["Pratibha Patil", "Sonia Gandhi", "Indira Gandhi", "Sarojini Naidu"], correctAnswer: "Indira Gandhi", category: "History", difficulty: "Easy", prizeLevel: "₹10,000", season: 9, episode: 18, year: 2017, timesAsked: 5 },
  { id: 7, text: "Saffron is obtained from which part of the Crocus plant?", options: ["Petals", "Stigma", "Roots", "Leaves"], correctAnswer: "Stigma", category: "Science", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 9, episode: 22, year: 2017, timesAsked: 2 },
  { id: 8, text: "Which state in India has the highest literacy rate?", options: ["Goa", "Kerala", "Mizoram", "Himachal Pradesh"], correctAnswer: "Kerala", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹40,000", season: 9, episode: 25, year: 2017, timesAsked: 4 },
  { id: 9, text: "The Battle of Plassey was fought in which year?", options: ["1757", "1764", "1857", "1947"], correctAnswer: "1757", category: "History", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 9, episode: 28, year: 2017, timesAsked: 3 },
  { id: 10, text: "Which organ in the human body produces insulin?", options: ["Liver", "Kidney", "Pancreas", "Heart"], correctAnswer: "Pancreas", category: "Science", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 9, episode: 30, year: 2017, timesAsked: 3 },
  { id: 11, text: "In which city is the Charminar located?", options: ["Delhi", "Hyderabad", "Jaipur", "Mumbai"], correctAnswer: "Hyderabad", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹10,000", season: 9, episode: 35, year: 2017, timesAsked: 4 },
  { id: 12, text: "Who is known as the Father of the Indian Constitution?", options: ["Mahatma Gandhi", "Jawaharlal Nehru", "B.R. Ambedkar", "Sardar Patel"], correctAnswer: "B.R. Ambedkar", category: "Polity", difficulty: "Easy", prizeLevel: "₹20,000", season: 9, episode: 38, year: 2017, timesAsked: 6 },
  { id: 13, text: "Which planet has the most moons in our solar system?", options: ["Jupiter", "Saturn", "Uranus", "Neptune"], correctAnswer: "Saturn", category: "Science", difficulty: "Medium", prizeLevel: "₹6,40,000", season: 9, episode: 42, year: 2017, timesAsked: 2 },
  { id: 14, text: "The Khajuraho temples are located in which state?", options: ["Rajasthan", "Madhya Pradesh", "Uttar Pradesh", "Odisha"], correctAnswer: "Madhya Pradesh", category: "Culture", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 9, episode: 45, year: 2017, timesAsked: 2 },
  { id: 15, text: "Which is the longest river in India?", options: ["Yamuna", "Godavari", "Ganga", "Brahmaputra"], correctAnswer: "Ganga", category: "Geography", difficulty: "Easy", prizeLevel: "₹10,000", season: 9, episode: 48, year: 2017, timesAsked: 5 },
  { id: 16, text: "Who painted the Mona Lisa?", options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Picasso"], correctAnswer: "Leonardo da Vinci", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹20,000", season: 9, episode: 50, year: 2017, timesAsked: 3 },
  { id: 17, text: "In Ramayana, what was the name of Lord Rama's wife?", options: ["Draupadi", "Sita", "Rukmini", "Radha"], correctAnswer: "Sita", category: "Mythology", difficulty: "Easy", prizeLevel: "₹5,000", season: 9, episode: 55, year: 2017, timesAsked: 3 },
  { id: 18, text: "The 'Quit India' movement was launched in which year?", options: ["1930", "1940", "1942", "1946"], correctAnswer: "1942", category: "History", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 9, episode: 58, year: 2017, timesAsked: 4 },
  { id: 19, text: "Which Indian cricketer is known as 'The Wall'?", options: ["Sachin Tendulkar", "Rahul Dravid", "Sourav Ganguly", "VVS Laxman"], correctAnswer: "Rahul Dravid", category: "Sports", difficulty: "Easy", prizeLevel: "₹40,000", season: 9, episode: 60, year: 2017, timesAsked: 4 },
  { id: 20, text: "What does DNA stand for?", options: ["Deoxyribonucleic Acid", "Dinucleic Acid", "Dioxynucleic Acid", "Deoxyribonitric Acid"], correctAnswer: "Deoxyribonucleic Acid", category: "Science", difficulty: "Medium", prizeLevel: "₹80,000", season: 9, episode: 62, year: 2017, timesAsked: 3 },
  { id: 21, text: "Which Bollywood film was India's first official entry to the Oscars?", options: ["Mother India", "Lagaan", "Salaam Bombay", "Pather Panchali"], correctAnswer: "Mother India", category: "Entertainment", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 9, episode: 65, year: 2017, timesAsked: 1 },
  { id: 22, text: "The famous Sun Temple is located at which place?", options: ["Madurai", "Konark", "Thanjavur", "Khajuraho"], correctAnswer: "Konark", category: "Culture", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 9, episode: 70, year: 2017, timesAsked: 3 },
  { id: 23, text: "Who invented the telephone?", options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Guglielmo Marconi"], correctAnswer: "Alexander Graham Bell", category: "Science", difficulty: "Easy", prizeLevel: "₹20,000", season: 9, episode: 74, year: 2017, timesAsked: 4 },
  { id: 24, text: "Which Indian freedom fighter was known as Lokmanya?", options: ["Gopal Krishna Gokhale", "Bal Gangadhar Tilak", "Lala Lajpat Rai", "Bipin Chandra Pal"], correctAnswer: "Bal Gangadhar Tilak", category: "History", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 9, episode: 78, year: 2017, timesAsked: 2 },
  { id: 25, text: "What is the national flower of India?", options: ["Rose", "Lotus", "Sunflower", "Jasmine"], correctAnswer: "Lotus", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹5,000", season: 9, episode: 82, year: 2017, timesAsked: 5 },

  // ===========================
  // SEASON 10 (2018) — 25 questions
  // ===========================
  { id: 26, text: "Which cricket ground is known as 'The Mecca of Cricket'?", options: ["Eden Gardens", "Lord's", "MCG", "Wankhede"], correctAnswer: "Lord's", category: "Sports", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 10, episode: 3, year: 2018, timesAsked: 3 },
  { id: 27, text: "In Hindu mythology, Garuda is the vahana of which god?", options: ["Shiva", "Brahma", "Vishnu", "Indra"], correctAnswer: "Vishnu", category: "Mythology", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 10, episode: 8, year: 2018, timesAsked: 2 },
  { id: 28, text: "Who was the first Indian woman to go to space?", options: ["Sunita Williams", "Kalpana Chawla", "Tessy Thomas", "Ritu Karidhal"], correctAnswer: "Kalpana Chawla", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹40,000", season: 10, episode: 12, year: 2018, timesAsked: 7 },
  { id: 29, text: "Which vitamin is produced when the human body is exposed to sunlight?", options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], correctAnswer: "Vitamin D", category: "Science", difficulty: "Easy", prizeLevel: "₹10,000", season: 10, episode: 18, year: 2018, timesAsked: 4 },
  { id: 30, text: "Bihu is the famous folk dance of which state?", options: ["Odisha", "Assam", "Gujarat", "Punjab"], correctAnswer: "Assam", category: "Culture", difficulty: "Medium", prizeLevel: "₹80,000", season: 10, episode: 25, year: 2018, timesAsked: 2 },
  { id: 31, text: "Which Rajput king built Hawa Mahal in Jaipur?", options: ["Jai Singh I", "Pratap Singh", "Sawai Man Singh", "Maharana Pratap"], correctAnswer: "Pratap Singh", category: "History", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 10, episode: 28, year: 2018, timesAsked: 1 },
  { id: 32, text: "What is the smallest bone in the human body?", options: ["Femur", "Stapes", "Radius", "Phalanx"], correctAnswer: "Stapes", category: "Science", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 10, episode: 32, year: 2018, timesAsked: 3 },
  { id: 33, text: "Which is the highest civilian award in India?", options: ["Padma Shri", "Padma Vibhushan", "Padma Bhushan", "Bharat Ratna"], correctAnswer: "Bharat Ratna", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹20,000", season: 10, episode: 35, year: 2018, timesAsked: 5 },
  { id: 34, text: "The Siachen Glacier is part of which mountain range?", options: ["Himalayas", "Karakoram", "Hindu Kush", "Aravalli"], correctAnswer: "Karakoram", category: "Geography", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 10, episode: 38, year: 2018, timesAsked: 1 },
  { id: 35, text: "Who composed the famous Gayatri Mantra?", options: ["Valmiki", "Vishwamitra", "Vashistha", "Vyasa"], correctAnswer: "Vishwamitra", category: "Mythology", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 10, episode: 42, year: 2018, timesAsked: 1 },
  { id: 36, text: "What is the speed of light approximately?", options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s", "3 × 10⁴ m/s"], correctAnswer: "3 × 10⁸ m/s", category: "Science", difficulty: "Medium", prizeLevel: "₹80,000", season: 10, episode: 45, year: 2018, timesAsked: 3 },
  { id: 37, text: "Which Indian classical musician is known as Tansen?", options: ["Amir Khusro", "Miyan Tansen", "Baiju Bawra", "Swami Haridas"], correctAnswer: "Miyan Tansen", category: "Culture", difficulty: "Easy", prizeLevel: "₹10,000", season: 10, episode: 48, year: 2018, timesAsked: 3 },
  { id: 38, text: "Which river forms the border between India and Pakistan in Punjab?", options: ["Chenab", "Ravi", "Sutlej", "Radcliffe Line (no river)"], correctAnswer: "Ravi", category: "Geography", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 10, episode: 50, year: 2018, timesAsked: 2 },
  { id: 39, text: "In which year was the Reserve Bank of India established?", options: ["1925", "1935", "1947", "1950"], correctAnswer: "1935", category: "General Knowledge", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 10, episode: 55, year: 2018, timesAsked: 2 },
  { id: 40, text: "Who was the captain of the 1983 Cricket World Cup winning Indian team?", options: ["Sunil Gavaskar", "Kapil Dev", "Mohinder Amarnath", "K. Srikkanth"], correctAnswer: "Kapil Dev", category: "Sports", difficulty: "Easy", prizeLevel: "₹40,000", season: 10, episode: 58, year: 2018, timesAsked: 5 },
  { id: 41, text: "Which element has the atomic number 1?", options: ["Helium", "Oxygen", "Hydrogen", "Carbon"], correctAnswer: "Hydrogen", category: "Science", difficulty: "Easy", prizeLevel: "₹5,000", season: 10, episode: 62, year: 2018, timesAsked: 4 },
  { id: 42, text: "The Jallianwala Bagh massacre took place in which city?", options: ["Lahore", "Delhi", "Amritsar", "Calcutta"], correctAnswer: "Amritsar", category: "History", difficulty: "Easy", prizeLevel: "₹20,000", season: 10, episode: 65, year: 2018, timesAsked: 5 },
  { id: 43, text: "Which country gifted the Statue of Liberty to the United States?", options: ["United Kingdom", "France", "Germany", "Spain"], correctAnswer: "France", category: "General Knowledge", difficulty: "Medium", prizeLevel: "₹80,000", season: 10, episode: 68, year: 2018, timesAsked: 3 },
  { id: 44, text: "Who directed the Bollywood film 'Sholay'?", options: ["Raj Kapoor", "Ramesh Sippy", "Yash Chopra", "Manmohan Desai"], correctAnswer: "Ramesh Sippy", category: "Entertainment", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 10, episode: 72, year: 2018, timesAsked: 3 },
  { id: 45, text: "What is the national animal of India?", options: ["Lion", "Elephant", "Royal Bengal Tiger", "Leopard"], correctAnswer: "Royal Bengal Tiger", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹5,000", season: 10, episode: 75, year: 2018, timesAsked: 6 },
  { id: 46, text: "Which dynasty built the Qutub Minar?", options: ["Mughal", "Slave Dynasty", "Tughlaq", "Lodi"], correctAnswer: "Slave Dynasty", category: "History", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 10, episode: 78, year: 2018, timesAsked: 1 },
  { id: 47, text: "The largest desert in the world is?", options: ["Sahara", "Gobi", "Antarctic", "Arabian"], correctAnswer: "Antarctic", category: "Geography", difficulty: "Hard", prizeLevel: "₹25,00,000", season: 10, episode: 80, year: 2018, timesAsked: 2 },
  { id: 48, text: "Which cricketer has scored the most international centuries?", options: ["Ricky Ponting", "Virat Kohli", "Sachin Tendulkar", "Jacques Kallis"], correctAnswer: "Sachin Tendulkar", category: "Sports", difficulty: "Easy", prizeLevel: "₹40,000", season: 10, episode: 82, year: 2018, timesAsked: 4 },
  { id: 49, text: "What is the full form of UNESCO?", options: ["United Nations Educational Scientific Cultural Org", "United Nations Economic Social Cultural Org", "Universal Nations Educational Scientific Cultural Org", "United Nations Environmental Scientific Cultural Org"], correctAnswer: "United Nations Educational Scientific Cultural Org", category: "General Knowledge", difficulty: "Medium", prizeLevel: "₹80,000", season: 10, episode: 85, year: 2018, timesAsked: 2 },
  { id: 50, text: "Gir National Park is famous for which animal?", options: ["Tiger", "Asiatic Lion", "Elephant", "Rhino"], correctAnswer: "Asiatic Lion", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹10,000", season: 10, episode: 88, year: 2018, timesAsked: 4 },

  // ===========================
  // SEASON 11 (2019) — 25 questions
  // ===========================
  { id: 51, text: "Which Indian state has the longest coastline?", options: ["Tamil Nadu", "Gujarat", "Maharashtra", "Andhra Pradesh"], correctAnswer: "Gujarat", category: "Geography", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 11, episode: 2, year: 2019, timesAsked: 3 },
  { id: 52, text: "Who is known as the 'Missile Man of India'?", options: ["Vikram Sarabhai", "Homi Bhabha", "APJ Abdul Kalam", "Satish Dhawan"], correctAnswer: "APJ Abdul Kalam", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹20,000", season: 11, episode: 7, year: 2019, timesAsked: 5 },
  { id: 53, text: "Which Bollywood film won the first National Film Award for Best Popular Film?", options: ["Sholay", "Lagaan", "Dilwale Dulhania Le Jayenge", "Jai Santoshi Maa"], correctAnswer: "Jai Santoshi Maa", category: "Entertainment", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 11, episode: 15, year: 2019, timesAsked: 1 },
  { id: 54, text: "The Panchayati Raj system was introduced by which constitutional amendment?", options: ["71st", "72nd", "73rd", "74th"], correctAnswer: "73rd", category: "Polity", difficulty: "Hard", prizeLevel: "₹25,00,000", season: 11, episode: 22, year: 2019, timesAsked: 2 },
  { id: 55, text: "Which river is also known as 'Dakhin Ganga'?", options: ["Godavari", "Krishna", "Kaveri", "Narmada"], correctAnswer: "Godavari", category: "Geography", difficulty: "Medium", prizeLevel: "₹6,40,000", season: 11, episode: 30, year: 2019, timesAsked: 2 },
  { id: 56, text: "How many fundamental rights are guaranteed by the Indian Constitution?", options: ["5", "6", "7", "8"], correctAnswer: "6", category: "Polity", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 11, episode: 1, year: 2019, timesAsked: 3 },
  { id: 57, text: "The Nobel Prize was established by a citizen of which country?", options: ["USA", "UK", "Sweden", "Germany"], correctAnswer: "Sweden", category: "General Knowledge", difficulty: "Medium", prizeLevel: "₹80,000", season: 11, episode: 5, year: 2019, timesAsked: 3 },
  { id: 58, text: "Who was the first Indian to win a Nobel Prize?", options: ["C.V. Raman", "Rabindranath Tagore", "Amartya Sen", "Mother Teresa"], correctAnswer: "Rabindranath Tagore", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹40,000", season: 11, episode: 10, year: 2019, timesAsked: 5 },
  { id: 59, text: "Wular Lake is situated in which Indian state?", options: ["Himachal Pradesh", "Uttarakhand", "Jammu & Kashmir", "Sikkim"], correctAnswer: "Jammu & Kashmir", category: "Geography", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 11, episode: 18, year: 2019, timesAsked: 2 },
  { id: 60, text: "Which Sikh Guru compiled the Adi Granth?", options: ["Guru Nanak", "Guru Angad", "Guru Arjan Dev", "Guru Gobind Singh"], correctAnswer: "Guru Arjan Dev", category: "History", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 11, episode: 25, year: 2019, timesAsked: 1 },
  { id: 61, text: "What is the boiling point of water at sea level in Celsius?", options: ["90°C", "100°C", "110°C", "120°C"], correctAnswer: "100°C", category: "Science", difficulty: "Easy", prizeLevel: "₹5,000", season: 11, episode: 28, year: 2019, timesAsked: 4 },
  { id: 62, text: "Who authored 'Arthashastra'?", options: ["Kalidas", "Kautilya", "Valmiki", "Banabhatta"], correctAnswer: "Kautilya", category: "History", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 11, episode: 32, year: 2019, timesAsked: 3 },
  { id: 63, text: "Which is the lightest gas?", options: ["Helium", "Hydrogen", "Oxygen", "Nitrogen"], correctAnswer: "Hydrogen", category: "Science", difficulty: "Easy", prizeLevel: "₹10,000", season: 11, episode: 35, year: 2019, timesAsked: 4 },
  { id: 64, text: "In which sport is the term 'Love' used for zero?", options: ["Cricket", "Badminton", "Tennis", "Table Tennis"], correctAnswer: "Tennis", category: "Sports", difficulty: "Easy", prizeLevel: "₹10,000", season: 11, episode: 38, year: 2019, timesAsked: 3 },
  { id: 65, text: "The Indian rupee symbol ₹ was designed by?", options: ["D. Udaya Kumar", "R.K. Laxman", "M.F. Husain", "Amrita Sher-Gil"], correctAnswer: "D. Udaya Kumar", category: "General Knowledge", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 11, episode: 40, year: 2019, timesAsked: 2 },
  { id: 66, text: "Nalanda University was located in which present-day state?", options: ["Uttar Pradesh", "Bihar", "Madhya Pradesh", "Rajasthan"], correctAnswer: "Bihar", category: "History", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 11, episode: 45, year: 2019, timesAsked: 3 },
  { id: 67, text: "Which Mughal emperor was known as 'Zinda Pir'?", options: ["Akbar", "Shah Jahan", "Aurangzeb", "Babur"], correctAnswer: "Aurangzeb", category: "History", difficulty: "Hard", prizeLevel: "₹25,00,000", season: 11, episode: 48, year: 2019, timesAsked: 1 },
  { id: 68, text: "Which gas is commonly used in fire extinguishers?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"], correctAnswer: "Carbon Dioxide", category: "Science", difficulty: "Easy", prizeLevel: "₹20,000", season: 11, episode: 52, year: 2019, timesAsked: 3 },
  { id: 69, text: "Bhimbetka rock shelters are located in which state?", options: ["Rajasthan", "Madhya Pradesh", "Gujarat", "Maharashtra"], correctAnswer: "Madhya Pradesh", category: "Culture", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 11, episode: 55, year: 2019, timesAsked: 1 },
  { id: 70, text: "Who was the first woman President of the Indian National Congress?", options: ["Sarojini Naidu", "Annie Besant", "Indira Gandhi", "Sonia Gandhi"], correctAnswer: "Annie Besant", category: "History", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 11, episode: 58, year: 2019, timesAsked: 2 },
  { id: 71, text: "Which hockey player is known as 'The Wizard'?", options: ["Dhyan Chand", "Balbir Singh", "Dhanraj Pillay", "Sandeep Singh"], correctAnswer: "Dhyan Chand", category: "Sports", difficulty: "Easy", prizeLevel: "₹40,000", season: 11, episode: 62, year: 2019, timesAsked: 4 },
  { id: 72, text: "Mount Kanchenjunga is located in which state?", options: ["Uttarakhand", "Sikkim", "Himachal Pradesh", "Arunachal Pradesh"], correctAnswer: "Sikkim", category: "Geography", difficulty: "Medium", prizeLevel: "₹80,000", season: 11, episode: 65, year: 2019, timesAsked: 3 },
  { id: 73, text: "Which actress is known as the 'Dream Girl' of Bollywood?", options: ["Madhubala", "Hema Malini", "Rekha", "Sridevi"], correctAnswer: "Hema Malini", category: "Entertainment", difficulty: "Easy", prizeLevel: "₹20,000", season: 11, episode: 70, year: 2019, timesAsked: 3 },
  { id: 74, text: "The Great Wall of China was mainly built to protect against invasions from?", options: ["Mongols", "Japanese", "Koreans", "Tibetans"], correctAnswer: "Mongols", category: "History", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 11, episode: 74, year: 2019, timesAsked: 2 },
  { id: 75, text: "Which is the largest organ of the human body?", options: ["Liver", "Brain", "Skin", "Lungs"], correctAnswer: "Skin", category: "Science", difficulty: "Easy", prizeLevel: "₹10,000", season: 11, episode: 78, year: 2019, timesAsked: 5 },

  // ===========================
  // SEASON 12 (2020) — 25 questions
  // ===========================
  { id: 76, text: "Which is the largest freshwater lake in India?", options: ["Dal Lake", "Wular Lake", "Chilika Lake", "Loktak Lake"], correctAnswer: "Wular Lake", category: "Geography", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 12, episode: 5, year: 2020, timesAsked: 1 },
  { id: 77, text: "Who composed the music for the Indian film 'Roja'?", options: ["Lata Mangeshkar", "A.R. Rahman", "R.D. Burman", "Ilaiyaraaja"], correctAnswer: "A.R. Rahman", category: "Entertainment", difficulty: "Easy", prizeLevel: "₹40,000", season: 12, episode: 12, year: 2020, timesAsked: 3 },
  { id: 78, text: "The headquarters of ISRO is located in which city?", options: ["Mumbai", "New Delhi", "Bengaluru", "Chennai"], correctAnswer: "Bengaluru", category: "Science", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 12, episode: 20, year: 2020, timesAsked: 4 },
  { id: 79, text: "Which freedom fighter is known as 'Netaji'?", options: ["Bhagat Singh", "Subhas Chandra Bose", "Sardar Patel", "Lala Lajpat Rai"], correctAnswer: "Subhas Chandra Bose", category: "History", difficulty: "Easy", prizeLevel: "₹10,000", season: 12, episode: 28, year: 2020, timesAsked: 6 },
  { id: 80, text: "What is the currency of Japan?", options: ["Yuan", "Won", "Yen", "Ringgit"], correctAnswer: "Yen", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹5,000", season: 12, episode: 35, year: 2020, timesAsked: 3 },
  { id: 81, text: "Which dance form combines martial arts and dance from Kerala?", options: ["Kathakali", "Kalaripayattu", "Mohiniyattam", "Theyyam"], correctAnswer: "Kalaripayattu", category: "Culture", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 12, episode: 8, year: 2020, timesAsked: 1 },
  { id: 82, text: "COVID-19 was declared a pandemic by WHO in which month of 2020?", options: ["January", "February", "March", "April"], correctAnswer: "March", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹10,000", season: 12, episode: 1, year: 2020, timesAsked: 3 },
  { id: 83, text: "Which vitamin deficiency causes Scurvy?", options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], correctAnswer: "Vitamin C", category: "Science", difficulty: "Medium", prizeLevel: "₹80,000", season: 12, episode: 15, year: 2020, timesAsked: 3 },
  { id: 84, text: "Rani Lakshmibai was the queen of which princely state?", options: ["Mewar", "Jhansi", "Gwalior", "Awadh"], correctAnswer: "Jhansi", category: "History", difficulty: "Easy", prizeLevel: "₹20,000", season: 12, episode: 22, year: 2020, timesAsked: 5 },
  { id: 85, text: "Which sport uses the terms 'birdie' and 'eagle'?", options: ["Tennis", "Cricket", "Golf", "Badminton"], correctAnswer: "Golf", category: "Sports", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 12, episode: 25, year: 2020, timesAsked: 2 },
  { id: 86, text: "The partition of Bengal was annulled in which year?", options: ["1905", "1911", "1919", "1935"], correctAnswer: "1911", category: "History", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 12, episode: 30, year: 2020, timesAsked: 1 },
  { id: 87, text: "Which planet is known as the Morning Star?", options: ["Mars", "Mercury", "Venus", "Jupiter"], correctAnswer: "Venus", category: "Science", difficulty: "Easy", prizeLevel: "₹10,000", season: 12, episode: 33, year: 2020, timesAsked: 4 },
  { id: 88, text: "Kaziranga National Park is famous for which species?", options: ["Bengal Tiger", "Asiatic Lion", "One-Horned Rhino", "Snow Leopard"], correctAnswer: "One-Horned Rhino", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹20,000", season: 12, episode: 38, year: 2020, timesAsked: 4 },
  { id: 89, text: "Who is the author of 'Gitanjali'?", options: ["Premchand", "Rabindranath Tagore", "Bankim Chandra", "Sarat Chandra"], correctAnswer: "Rabindranath Tagore", category: "Literature", difficulty: "Easy", prizeLevel: "₹40,000", season: 12, episode: 40, year: 2020, timesAsked: 5 },
  { id: 90, text: "Which instrument is Pandit Ravi Shankar associated with?", options: ["Tabla", "Sitar", "Sarod", "Flute"], correctAnswer: "Sitar", category: "Culture", difficulty: "Easy", prizeLevel: "₹10,000", season: 12, episode: 42, year: 2020, timesAsked: 3 },
  { id: 91, text: "The Lucknow Pact of 1916 was between which two parties?", options: ["Congress & Muslim League", "Congress & Hindu Mahasabha", "Muslim League & Khilafat", "Congress & Swaraj Party"], correctAnswer: "Congress & Muslim League", category: "History", difficulty: "Hard", prizeLevel: "₹25,00,000", season: 12, episode: 45, year: 2020, timesAsked: 1 },
  { id: 92, text: "Which is the longest bone in the human body?", options: ["Humerus", "Tibia", "Femur", "Spine"], correctAnswer: "Femur", category: "Science", difficulty: "Easy", prizeLevel: "₹20,000", season: 12, episode: 48, year: 2020, timesAsked: 5 },
  { id: 93, text: "Sardar Vallabhbhai Patel is known as the?", options: ["Father of Nation", "Iron Man of India", "Grand Old Man", "Frontier Gandhi"], correctAnswer: "Iron Man of India", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹10,000", season: 12, episode: 52, year: 2020, timesAsked: 5 },
  { id: 94, text: "The book 'Discovery of India' was written by?", options: ["Mahatma Gandhi", "Jawaharlal Nehru", "B.R. Ambedkar", "Rabindranath Tagore"], correctAnswer: "Jawaharlal Nehru", category: "Literature", difficulty: "Medium", prizeLevel: "₹80,000", season: 12, episode: 55, year: 2020, timesAsked: 3 },
  { id: 95, text: "The famous Dilwara Temples are situated in?", options: ["Rajasthan", "Gujarat", "Maharashtra", "Madhya Pradesh"], correctAnswer: "Rajasthan", category: "Culture", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 12, episode: 58, year: 2020, timesAsked: 2 },
  { id: 96, text: "Which bowler has taken the most wickets in Test cricket?", options: ["Shane Warne", "Muttiah Muralitharan", "Anil Kumble", "James Anderson"], correctAnswer: "Muttiah Muralitharan", category: "Sports", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 12, episode: 60, year: 2020, timesAsked: 2 },
  { id: 97, text: "Photosynthesis takes place in which part of the plant?", options: ["Root", "Stem", "Leaf", "Flower"], correctAnswer: "Leaf", category: "Science", difficulty: "Easy", prizeLevel: "₹5,000", season: 12, episode: 62, year: 2020, timesAsked: 4 },
  { id: 98, text: "Which country has the largest population in the world as of 2020?", options: ["India", "USA", "China", "Indonesia"], correctAnswer: "China", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹10,000", season: 12, episode: 65, year: 2020, timesAsked: 3 },
  { id: 99, text: "The first war of Indian Independence took place in which year?", options: ["1847", "1857", "1867", "1877"], correctAnswer: "1857", category: "History", difficulty: "Easy", prizeLevel: "₹20,000", season: 12, episode: 68, year: 2020, timesAsked: 6 },
  { id: 100, text: "Which Bollywood actor is known as the 'King of Romance'?", options: ["Amitabh Bachchan", "Shah Rukh Khan", "Salman Khan", "Aamir Khan"], correctAnswer: "Shah Rukh Khan", category: "Entertainment", difficulty: "Easy", prizeLevel: "₹10,000", season: 12, episode: 72, year: 2020, timesAsked: 3 },

  // ===========================
  // SEASON 13 (2021) — 25 questions
  // ===========================
  { id: 101, text: "Which Indian classical dance form originated in Kerala?", options: ["Bharatanatyam", "Kathakali", "Odissi", "Kuchipudi"], correctAnswer: "Kathakali", category: "Culture", difficulty: "Medium", prizeLevel: "₹80,000", season: 13, episode: 4, year: 2021, timesAsked: 3 },
  { id: 102, text: "Mount Everest is located on the border of which two countries?", options: ["India & China", "Nepal & China", "Nepal & India", "Bhutan & China"], correctAnswer: "Nepal & China", category: "Geography", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 13, episode: 10, year: 2021, timesAsked: 2 },
  { id: 103, text: "Who was the first President of independent India?", options: ["Jawaharlal Nehru", "Dr. Rajendra Prasad", "Sardar Patel", "B.R. Ambedkar"], correctAnswer: "Dr. Rajendra Prasad", category: "History", difficulty: "Easy", prizeLevel: "₹20,000", season: 13, episode: 18, year: 2021, timesAsked: 4 },
  { id: 104, text: "In which year did India win its first Cricket World Cup?", options: ["1975", "1983", "1987", "1996"], correctAnswer: "1983", category: "Sports", difficulty: "Easy", prizeLevel: "₹40,000", season: 13, episode: 25, year: 2021, timesAsked: 5 },
  { id: 105, text: "Which gas is most abundant in the Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], correctAnswer: "Nitrogen", category: "Science", difficulty: "Easy", prizeLevel: "₹10,000", season: 13, episode: 32, year: 2021, timesAsked: 6 },
  { id: 106, text: "Which Mughal emperor introduced the Mansabdari system?", options: ["Babur", "Humayun", "Akbar", "Jahangir"], correctAnswer: "Akbar", category: "History", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 13, episode: 42, year: 2021, timesAsked: 1 },
  { id: 107, text: "The Indian Space Research Organisation was founded in which year?", options: ["1962", "1969", "1972", "1975"], correctAnswer: "1969", category: "Science", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 13, episode: 8, year: 2021, timesAsked: 2 },
  { id: 108, text: "Which is the smallest state in India by area?", options: ["Sikkim", "Goa", "Tripura", "Mizoram"], correctAnswer: "Goa", category: "Geography", difficulty: "Easy", prizeLevel: "₹10,000", season: 13, episode: 14, year: 2021, timesAsked: 4 },
  { id: 109, text: "Who is known as the 'Lady with the Lamp'?", options: ["Mother Teresa", "Florence Nightingale", "Clara Barton", "Mary Seacole"], correctAnswer: "Florence Nightingale", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹20,000", season: 13, episode: 20, year: 2021, timesAsked: 3 },
  { id: 110, text: "Which is the most spoken language in the world by native speakers?", options: ["English", "Hindi", "Mandarin Chinese", "Spanish"], correctAnswer: "Mandarin Chinese", category: "General Knowledge", difficulty: "Medium", prizeLevel: "₹80,000", season: 13, episode: 28, year: 2021, timesAsked: 3 },
  { id: 111, text: "The RBI was nationalized in which year?", options: ["1947", "1949", "1951", "1955"], correctAnswer: "1949", category: "General Knowledge", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 13, episode: 35, year: 2021, timesAsked: 1 },
  { id: 112, text: "Which Veda is the oldest?", options: ["Samaveda", "Rigveda", "Yajurveda", "Atharvaveda"], correctAnswer: "Rigveda", category: "Mythology", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 13, episode: 38, year: 2021, timesAsked: 2 },
  { id: 113, text: "Who was the first Indian woman to climb Mount Everest?", options: ["Arunima Sinha", "Bachendri Pal", "Malavath Purna", "Santosh Yadav"], correctAnswer: "Bachendri Pal", category: "Sports", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 13, episode: 45, year: 2021, timesAsked: 3 },
  { id: 114, text: "The chemical formula for table salt is?", options: ["KCl", "NaCl", "CaCl2", "MgCl2"], correctAnswer: "NaCl", category: "Science", difficulty: "Easy", prizeLevel: "₹5,000", season: 13, episode: 50, year: 2021, timesAsked: 4 },
  { id: 115, text: "Which Rajasthani folk dance is performed by women balancing pots?", options: ["Ghoomar", "Chari", "Bhavai", "Kalbelia"], correctAnswer: "Bhavai", category: "Culture", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 13, episode: 55, year: 2021, timesAsked: 1 },
  { id: 116, text: "Who founded the Servants of India Society?", options: ["B.G. Tilak", "G.K. Gokhale", "M.G. Ranade", "Dadabhai Naoroji"], correctAnswer: "G.K. Gokhale", category: "History", difficulty: "Hard", prizeLevel: "₹25,00,000", season: 13, episode: 60, year: 2021, timesAsked: 1 },
  { id: 117, text: "The Indian Olympic Association was established in which year?", options: ["1920", "1924", "1927", "1932"], correctAnswer: "1927", category: "Sports", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 13, episode: 65, year: 2021, timesAsked: 1 },
  { id: 118, text: "Which Indian film was the first to be submitted for the Palme d'Or at Cannes?", options: ["Neecha Nagar", "Pather Panchali", "Do Bigha Zamin", "Awaara"], correctAnswer: "Neecha Nagar", category: "Entertainment", difficulty: "Hard", prizeLevel: "₹50,00,000", season: 13, episode: 70, year: 2021, timesAsked: 1 },
  { id: 119, text: "The Ganges river dolphin is also known as?", options: ["Susu", "Boto", "Baiji", "Tucuxi"], correctAnswer: "Susu", category: "Science", difficulty: "Hard", prizeLevel: "₹25,00,000", season: 13, episode: 75, year: 2021, timesAsked: 1 },
  { id: 120, text: "Which city hosted the first Asian Games?", options: ["Tokyo", "Manila", "New Delhi", "Jakarta"], correctAnswer: "New Delhi", category: "Sports", difficulty: "Medium", prizeLevel: "₹80,000", season: 13, episode: 78, year: 2021, timesAsked: 3 },
  { id: 121, text: "Tipu Sultan was the ruler of which kingdom?", options: ["Mysore", "Hyderabad", "Awadh", "Bengal"], correctAnswer: "Mysore", category: "History", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 13, episode: 80, year: 2021, timesAsked: 3 },
  { id: 122, text: "Which metal is liquid at room temperature?", options: ["Iron", "Lead", "Mercury", "Zinc"], correctAnswer: "Mercury", category: "Science", difficulty: "Easy", prizeLevel: "₹10,000", season: 13, episode: 82, year: 2021, timesAsked: 5 },
  { id: 123, text: "The book 'My Experiments with Truth' is the autobiography of?", options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "Subhas Chandra Bose"], correctAnswer: "Mahatma Gandhi", category: "Literature", difficulty: "Easy", prizeLevel: "₹20,000", season: 13, episode: 85, year: 2021, timesAsked: 5 },
  { id: 124, text: "Hampi ruins are located in which state?", options: ["Tamil Nadu", "Karnataka", "Andhra Pradesh", "Kerala"], correctAnswer: "Karnataka", category: "Culture", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 13, episode: 86, year: 2021, timesAsked: 2 },
  { id: 125, text: "Which Indian batsman scored the first-ever double century in ODIs?", options: ["Virender Sehwag", "Sachin Tendulkar", "Rohit Sharma", "Virat Kohli"], correctAnswer: "Sachin Tendulkar", category: "Sports", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 13, episode: 88, year: 2021, timesAsked: 4 },

  // ===========================
  // SEASON 14 (2022) — 25 questions
  // ===========================
  { id: 126, text: "Kathak dance form originated from which region of India?", options: ["South India", "North India", "East India", "West India"], correctAnswer: "North India", category: "Culture", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 14, episode: 6, year: 2022, timesAsked: 2 },
  { id: 127, text: "Which article of the Indian Constitution abolishes untouchability?", options: ["Article 15", "Article 16", "Article 17", "Article 18"], correctAnswer: "Article 17", category: "Polity", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 14, episode: 14, year: 2022, timesAsked: 2 },
  { id: 128, text: "Who directed the Bollywood film 'Lagaan'?", options: ["Rajkumar Hirani", "Ashutosh Gowariker", "Sanjay Leela Bhansali", "Aamir Khan"], correctAnswer: "Ashutosh Gowariker", category: "Entertainment", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 14, episode: 22, year: 2022, timesAsked: 3 },
  { id: 129, text: "The Sundarbans mangrove forest is shared between India and which country?", options: ["Myanmar", "Sri Lanka", "Bangladesh", "Nepal"], correctAnswer: "Bangladesh", category: "Geography", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 14, episode: 30, year: 2022, timesAsked: 2 },
  { id: 130, text: "What is the SI unit of electric current?", options: ["Volt", "Watt", "Ohm", "Ampere"], correctAnswer: "Ampere", category: "Science", difficulty: "Easy", prizeLevel: "₹10,000", season: 14, episode: 38, year: 2022, timesAsked: 4 },
  { id: 131, text: "Which temple is known as the 'Black Pagoda'?", options: ["Jagannath Temple", "Konark Sun Temple", "Lingaraj Temple", "Brihadeeswarar Temple"], correctAnswer: "Konark Sun Temple", category: "Culture", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 14, episode: 8, year: 2022, timesAsked: 1 },
  { id: 132, text: "The Brahmaputra river is known as what in Tibet?", options: ["Tsangpo", "Meghna", "Padma", "Yarlung"], correctAnswer: "Tsangpo", category: "Geography", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 14, episode: 12, year: 2022, timesAsked: 1 },
  { id: 133, text: "Which is the largest gland in the human body?", options: ["Pancreas", "Thyroid", "Liver", "Pituitary"], correctAnswer: "Liver", category: "Science", difficulty: "Easy", prizeLevel: "₹20,000", season: 14, episode: 18, year: 2022, timesAsked: 4 },
  { id: 134, text: "Neeraj Chopra won Olympic gold in which event?", options: ["Shot Put", "Discus Throw", "Javelin Throw", "Hammer Throw"], correctAnswer: "Javelin Throw", category: "Sports", difficulty: "Easy", prizeLevel: "₹10,000", season: 14, episode: 25, year: 2022, timesAsked: 4 },
  { id: 135, text: "Who was the last Governor-General of independent India?", options: ["Lord Mountbatten", "C. Rajagopalachari", "Jawaharlal Nehru", "Rajendra Prasad"], correctAnswer: "C. Rajagopalachari", category: "History", difficulty: "Hard", prizeLevel: "₹25,00,000", season: 14, episode: 28, year: 2022, timesAsked: 2 },
  { id: 136, text: "Which programming language is named after a coffee-producing island?", options: ["Python", "Java", "C++", "Ruby"], correctAnswer: "Java", category: "Science", difficulty: "Easy", prizeLevel: "₹10,000", season: 14, episode: 32, year: 2022, timesAsked: 2 },
  { id: 137, text: "The Chipko Movement was started in which state?", options: ["Himachal Pradesh", "Uttarakhand", "Rajasthan", "Madhya Pradesh"], correctAnswer: "Uttarakhand", category: "General Knowledge", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 14, episode: 38, year: 2022, timesAsked: 3 },
  { id: 138, text: "Who composed 'Vande Mataram'?", options: ["Rabindranath Tagore", "Bankim Chandra Chattopadhyay", "Sarojini Naidu", "Muhammad Iqbal"], correctAnswer: "Bankim Chandra Chattopadhyay", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹40,000", season: 14, episode: 42, year: 2022, timesAsked: 5 },
  { id: 139, text: "Which planet is known as the 'Blue Planet'?", options: ["Neptune", "Uranus", "Earth", "Venus"], correctAnswer: "Earth", category: "Science", difficulty: "Easy", prizeLevel: "₹5,000", season: 14, episode: 48, year: 2022, timesAsked: 4 },
  { id: 140, text: "The Simon Commission visited India in which year?", options: ["1925", "1928", "1930", "1932"], correctAnswer: "1928", category: "History", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 14, episode: 50, year: 2022, timesAsked: 1 },
  { id: 141, text: "Mary Kom is associated with which sport?", options: ["Wrestling", "Boxing", "Weightlifting", "Judo"], correctAnswer: "Boxing", category: "Sports", difficulty: "Easy", prizeLevel: "₹20,000", season: 14, episode: 55, year: 2022, timesAsked: 4 },
  { id: 142, text: "Which Indian state is known as the 'Spice Garden of India'?", options: ["Karnataka", "Tamil Nadu", "Kerala", "Goa"], correctAnswer: "Kerala", category: "General Knowledge", difficulty: "Medium", prizeLevel: "₹80,000", season: 14, episode: 58, year: 2022, timesAsked: 3 },
  { id: 143, text: "The Ajanta caves are located in which state?", options: ["Karnataka", "Madhya Pradesh", "Maharashtra", "Rajasthan"], correctAnswer: "Maharashtra", category: "Culture", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 14, episode: 62, year: 2022, timesAsked: 3 },
  { id: 144, text: "Who was the first Indian to win an individual Olympic gold medal?", options: ["Milkha Singh", "Abhinav Bindra", "Neeraj Chopra", "Karnam Malleswari"], correctAnswer: "Abhinav Bindra", category: "Sports", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 14, episode: 68, year: 2022, timesAsked: 3 },
  { id: 145, text: "Which part of the Constitution deals with Fundamental Duties?", options: ["Part III", "Part IV", "Part IVA", "Part V"], correctAnswer: "Part IVA", category: "Polity", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 14, episode: 72, year: 2022, timesAsked: 1 },
  { id: 146, text: "Hemoglobin contains which metal?", options: ["Copper", "Iron", "Zinc", "Magnesium"], correctAnswer: "Iron", category: "Science", difficulty: "Medium", prizeLevel: "₹80,000", season: 14, episode: 74, year: 2022, timesAsked: 3 },
  { id: 147, text: "Which city is known as the 'Manchester of India'?", options: ["Mumbai", "Ahmedabad", "Surat", "Kanpur"], correctAnswer: "Ahmedabad", category: "General Knowledge", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 14, episode: 76, year: 2022, timesAsked: 3 },
  { id: 148, text: "The autobiography 'Long Walk to Freedom' is written by?", options: ["Mahatma Gandhi", "Martin Luther King Jr.", "Nelson Mandela", "Barack Obama"], correctAnswer: "Nelson Mandela", category: "Literature", difficulty: "Medium", prizeLevel: "₹80,000", season: 14, episode: 78, year: 2022, timesAsked: 2 },
  { id: 149, text: "Which Indian emperor is called 'Napoleon of India'?", options: ["Chandragupta Maurya", "Ashoka", "Samudragupta", "Harsha"], correctAnswer: "Samudragupta", category: "History", difficulty: "Hard", prizeLevel: "₹25,00,000", season: 14, episode: 80, year: 2022, timesAsked: 2 },
  { id: 150, text: "The Palk Strait separates India from which country?", options: ["Bangladesh", "Myanmar", "Sri Lanka", "Maldives"], correctAnswer: "Sri Lanka", category: "Geography", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 14, episode: 82, year: 2022, timesAsked: 2 },

  // ===========================
  // SEASON 15 (2023) — 25 questions
  // ===========================
  { id: 151, text: "Who is the author of the book 'Wings of Fire'?", options: ["Chetan Bhagat", "APJ Abdul Kalam", "R.K. Narayan", "Ruskin Bond"], correctAnswer: "APJ Abdul Kalam", category: "Literature", difficulty: "Easy", prizeLevel: "₹20,000", season: 15, episode: 3, year: 2023, timesAsked: 4 },
  { id: 152, text: "Which Indian state is the largest producer of tea?", options: ["Kerala", "West Bengal", "Assam", "Tamil Nadu"], correctAnswer: "Assam", category: "General Knowledge", difficulty: "Medium", prizeLevel: "₹80,000", season: 15, episode: 10, year: 2023, timesAsked: 3 },
  { id: 153, text: "Chandrayaan-3 landed near which lunar region?", options: ["North Pole", "South Pole", "Equator", "Far Side"], correctAnswer: "South Pole", category: "Science", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 15, episode: 18, year: 2023, timesAsked: 1 },
  { id: 154, text: "Which Sikh Guru established the Khalsa?", options: ["Guru Nanak", "Guru Gobind Singh", "Guru Tegh Bahadur", "Guru Arjan Dev"], correctAnswer: "Guru Gobind Singh", category: "History", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 15, episode: 25, year: 2023, timesAsked: 3 },
  { id: 155, text: "Which Indian city is known as the 'Silicon Valley of India'?", options: ["Hyderabad", "Pune", "Bengaluru", "Chennai"], correctAnswer: "Bengaluru", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹10,000", season: 15, episode: 32, year: 2023, timesAsked: 5 },
  { id: 156, text: "Which mission was India's first interplanetary mission?", options: ["Chandrayaan-1", "Mangalyaan", "Chandrayaan-2", "Aditya-L1"], correctAnswer: "Mangalyaan", category: "Science", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 15, episode: 5, year: 2023, timesAsked: 2 },
  { id: 157, text: "The G20 Summit 2023 was held in which Indian city?", options: ["Mumbai", "Bengaluru", "New Delhi", "Kolkata"], correctAnswer: "New Delhi", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹10,000", season: 15, episode: 8, year: 2023, timesAsked: 3 },
  { id: 158, text: "Who was the first Chief Justice of India?", options: ["M. Patanjali Sastri", "H.J. Kania", "B.K. Mukherjea", "S.R. Das"], correctAnswer: "H.J. Kania", category: "Polity", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 15, episode: 15, year: 2023, timesAsked: 1 },
  { id: 159, text: "Bharatanatyam dance form originated in which state?", options: ["Kerala", "Karnataka", "Tamil Nadu", "Andhra Pradesh"], correctAnswer: "Tamil Nadu", category: "Culture", difficulty: "Easy", prizeLevel: "₹20,000", season: 15, episode: 20, year: 2023, timesAsked: 3 },
  { id: 160, text: "The Tropic of Cancer passes through how many Indian states?", options: ["6", "7", "8", "9"], correctAnswer: "8", category: "Geography", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 15, episode: 28, year: 2023, timesAsked: 1 },
  { id: 161, text: "Which Indian film won the Oscar for Best Original Song in 2023?", options: ["Ponniyin Selvan", "RRR", "Kantara", "Pathaan"], correctAnswer: "RRR", category: "Entertainment", difficulty: "Easy", prizeLevel: "₹40,000", season: 15, episode: 30, year: 2023, timesAsked: 3 },
  { id: 162, text: "What does UPI stand for?", options: ["Unified Payment Interface", "Universal Payment Integration", "United Payment Interface", "Unified Pay India"], correctAnswer: "Unified Payment Interface", category: "General Knowledge", difficulty: "Easy", prizeLevel: "₹10,000", season: 15, episode: 35, year: 2023, timesAsked: 3 },
  { id: 163, text: "Which acid is found in lemon?", options: ["Acetic Acid", "Citric Acid", "Lactic Acid", "Tartaric Acid"], correctAnswer: "Citric Acid", category: "Science", difficulty: "Easy", prizeLevel: "₹5,000", season: 15, episode: 38, year: 2023, timesAsked: 4 },
  { id: 164, text: "The Battle of Haldighati was fought between Maharana Pratap and?", options: ["Akbar", "Man Singh I", "Sher Shah Suri", "Aurangzeb"], correctAnswer: "Man Singh I", category: "History", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 15, episode: 40, year: 2023, timesAsked: 2 },
  { id: 165, text: "Which stadium hosted the 2023 Cricket World Cup final?", options: ["Wankhede", "Eden Gardens", "Narendra Modi Stadium", "M. Chinnaswamy"], correctAnswer: "Narendra Modi Stadium", category: "Sports", difficulty: "Easy", prizeLevel: "₹40,000", season: 15, episode: 45, year: 2023, timesAsked: 3 },
  { id: 166, text: "Which pass connects Srinagar to Leh?", options: ["Rohtang Pass", "Zoji La", "Khardung La", "Banihal Pass"], correctAnswer: "Zoji La", category: "Geography", difficulty: "Hard", prizeLevel: "₹6,40,000", season: 15, episode: 48, year: 2023, timesAsked: 1 },
  { id: 167, text: "The pH value of pure water is?", options: ["5", "6", "7", "8"], correctAnswer: "7", category: "Science", difficulty: "Easy", prizeLevel: "₹10,000", season: 15, episode: 52, year: 2023, timesAsked: 5 },
  { id: 168, text: "Who wrote the play 'Shakuntalaa'?", options: ["Kalidas", "Bhasa", "Shudraka", "Bhavabhuti"], correctAnswer: "Kalidas", category: "Literature", difficulty: "Medium", prizeLevel: "₹80,000", season: 15, episode: 55, year: 2023, timesAsked: 3 },
  { id: 169, text: "Kambala is a traditional buffalo race of which state?", options: ["Tamil Nadu", "Karnataka", "Kerala", "Andhra Pradesh"], correctAnswer: "Karnataka", category: "Culture", difficulty: "Medium", prizeLevel: "₹3,20,000", season: 15, episode: 58, year: 2023, timesAsked: 2 },
  { id: 170, text: "Which freedom fighter started the newspaper 'Kesari'?", options: ["Gokhale", "Tilak", "Dadabhai Naoroji", "Annie Besant"], correctAnswer: "Tilak", category: "History", difficulty: "Medium", prizeLevel: "₹1,60,000", season: 15, episode: 62, year: 2023, timesAsked: 2 },
  { id: 171, text: "Aditya-L1 was launched to study which celestial body?", options: ["Moon", "Mars", "Sun", "Venus"], correctAnswer: "Sun", category: "Science", difficulty: "Easy", prizeLevel: "₹20,000", season: 15, episode: 65, year: 2023, timesAsked: 3 },
  { id: 172, text: "Who is the youngest Indian to win an Olympic medal?", options: ["PV Sindhu", "Saina Nehwal", "Neeraj Chopra", "Leander Paes"], correctAnswer: "Leander Paes", category: "Sports", difficulty: "Hard", prizeLevel: "₹25,00,000", season: 15, episode: 68, year: 2023, timesAsked: 1 },
  { id: 173, text: "The Hornbill Festival is celebrated in which state?", options: ["Meghalaya", "Nagaland", "Manipur", "Assam"], correctAnswer: "Nagaland", category: "Culture", difficulty: "Medium", prizeLevel: "₹80,000", season: 15, episode: 70, year: 2023, timesAsked: 2 },
  { id: 174, text: "What is the chemical formula of Ozone?", options: ["O", "O2", "O3", "O4"], correctAnswer: "O3", category: "Science", difficulty: "Easy", prizeLevel: "₹10,000", season: 15, episode: 74, year: 2023, timesAsked: 4 },
  { id: 175, text: "Which schedule of the Indian Constitution lists languages?", options: ["7th Schedule", "8th Schedule", "9th Schedule", "10th Schedule"], correctAnswer: "8th Schedule", category: "Polity", difficulty: "Hard", prizeLevel: "₹12,50,000", season: 15, episode: 78, year: 2023, timesAsked: 1 },
];

export const hosts: Host[] = [
  {
    name: "Amitabh Bachchan",
    seasons: [9, 10, 11, 12, 13, 14, 15],
    yearsActive: "2017-2023",
    totalEpisodesHosted: 578,
    image: "AB",
  },
];

// Analytics helpers
export function getTotalPrizeMoney(): number {
  return seasons.reduce((sum, s) => sum + s.totalPrizeMoney, 0);
}

export function getTotalEpisodes(): number {
  return seasons.reduce((sum, s) => sum + s.episodes, 0);
}

export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  questions.forEach((q) => {
    counts[q.category] = (counts[q.category] || 0) + 1;
  });
  return counts;
}

export function getDifficultyCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  questions.forEach((q) => {
    counts[q.difficulty] = (counts[q.difficulty] || 0) + 1;
  });
  return counts;
}

export function getQuestionsBySeason(seasonNum: number): Question[] {
  return questions.filter((q) => q.season === seasonNum);
}

export function formatCurrency(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatFullCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
