const questions = {
    "Have you ever taken nudes?": false,
    "What’s something you’re grateful for from a past relationship?": true,
    "What emotions or moods dictate your life the most?": true,
    "If you chose a new name, what would it be? What about for the person next to you?": true,
    "What’s the biggest cause of stress in your life right now?": true,
    "What do you take as a reliable sign that someone is unkind?": true,
    "When was the last time you felt [emotion]?": true,
    "When did your childhood end? (And, if it’s a different question to you: when did your adulthood begin?)": true,
    "What’s a time you’ve embarrassed yourself in front of someone you were interested in?": true,
    "Why do you have your political views?": true,
    "Which body part below the chin do you find least attractive?": false,
    "Do you think your father is proud of you?": true,
    "What’s the horniest thing you’ve ever said?": false,
    "Of all the people who you’ve had a relationship with, or a serious crush on, who was the most attractive?": true,
    "Of all the people who you’ve had a relationship with, or a serious crush on, who was the most intelligent?": true,
    "Of all the people who you’ve had a relationship with, or a serious crush on, who was the most unexpected?": true,
    "If you could ask someone three questions to try and determine how intelligent they are, what questions would you ask?": true,
    "If you had to live in a country that starts with the same letter as your name, which would it be?": true,
    "If you could get into a relationship with anyone we know, who would it be? And why?": true,
    "What’s the ideal time of day to have sex?": false,
    "If you had to pick a new name, what would it be?": true,
    "If you had to rate yourself in bed, what would you give yourself out of 10?": false,
    "If you had to date a friend’s ex, who would you choose?": true,
    "How much would someone have to pay you to have sex with one of your cousins?": false,
    "Of all the people you’ve had sex with, who was the best?": false,
    "I saw someone say that everyone found a book or film etc between the ages of 9-13 that fundamentally shaped their worldview. Is there any example you can think of for yourself?": true,
    "What is a kink that you will shame?": false,
    "What’s something about your body that none of us would know about?": false,
    "Who’s your role model?": true,
    "What is the most intimate moment you’ve ever had with someone?": false,
    "Do you think there is anyone who misses you?": true,
    "Which film best captures your life or personality?": true,
    "If you could only date people with a certain personality trait, which trait would you choose?": true,
    "If you could only date people with a certain interest or hobby, which interest or hobby would you choose?": true,
    "If you could only date people with a certain physical feature, which feature would you choose?": true,
    "What’s a cherished memory you have with someone here?": true,
    "What would you do if, the first time you told a partner you loved them, they didn’t say it back?": true,
    "In a sentence of only five words, describe how you’d like the rest of your life to go.": true,
    "What’s the greatest feeling in the world?": true,
    "What’s something sexual you haven’t tried but you’d like to?": false,
    "When was the last time you sexted someone?": false,
    "Who was the first person you ever sexted?": false,
    "If you could only have oral sex or penetrative sex for the rest of your life, which would you pick?": false,
    "Are you the villain in anyone’s story?": true,
    "What’s a law that you would implement?": true,
    "Do you think it’s morally permissible for people to marry their cousins?": true,
    "How many partners could someone have before you deemed it be ridiculous?": false,
    "Which of your erotic fantasies shames you most?": false,
    "What are non negotiable needs you have in a relationship?": true,
    "What’s some advice you would give me for the next year?": true,
    "What is the most arrogant thing you truly believe?": true,
    "How would you define pegging? What is your personal relationship to it?": false,
    "Get someone to give you a number from 1 to (…) and then read out that note from your notes app": true,
    "Would you prefer a fast, fiery romance or a slow and steady one?": true,
    "You have to immediately either have a child or be married. Which do you choose?": true,
    "What’s your most masculine interest? What’s your most feminine interest?": true,
    "Minus big arguments and forced long distance, what would make you think it’s time to end a relationship?": true,
    "Would you rather have a successful career and unsuccessful love life, or vice versa?": true,
    "What’s your earliest memory of food?": true,
    "What’s the best song ever?": true,
    "What’s a song, film, or book that embodies what love is like to you?": true,
    "Which body part below the neck do you find most attractive?": false,
    "What percentage of the time you’re having sex do you orgasm?": false,
    "What size is a perfect party?": true,
    "What’s a political or moral belief of yours that you defy in your actions, and why do you think you do that?": true,
    "What do you take as a reliable sign that someone is unintelligent?": true,
    "In sex are you more likely to be the first or second to orgasm?": false,
    "If you had to sing a song live, which would you choose?": true,
    "What would you be afraid to be eliminated on Naked Attraction for?": false,
    "What role does music play in your life?": true,
    "What would you do if the problems in your life were cured?": true,
    "If you had to have sex with someone you’ve lived with, who would it be?": false,
    "What is the best and worst thing about the way your parents raised you?": true,
    "How do you tend to feel after having sex?": false,
    "What age range does your physical attraction have?": false,
    "If you could add a zero to any number in your life, what would you add it to?": true,
    "How sexually active would you like to be, ideally?": false,
    "Do you have any sense of when in your life you were closest to (an accidental) death?": true,
    "What does ethics mean to you?": true,
    "What do you think the point of art is?": true,
    "What are you a snob about?": true,
    "Are there any people that you know personally who you have tried to emulate?": true,
    "Do you have any mottos or mantras that you try to live by?": true,
    "Suppose that you had to be famous. What would you like to be famous for?": true,
    "Do you have any favourite words?": true,
    "If you had to be married (for the rest of your life) to someone you’ve been with in the past, who would you choose?": true,
    "If you could do something knowing that you absolutely could not fail, what would you do?": true,
    "Would you rather be seen as cool, pretty, or hot?": true,
    "If your life was a quest, what would it be a quest for? Name three things.": true,
    "What kind of person would your parents pair you with?": true,
    "If you are the main character in your life, who is the secondary character?": true,
    "Are you more astonished by how much we humans know, or by how little we know?": true,
    "What is a red flag about you, and what is a green flag about you?": true,
    "What do you think heaven would be like?": true,
    "What’s the highest amount of money you could spend for a friend without expecting them to pay you back?": true,
    "How many years of your life would you trade to have your dream body/appearance?": true,
    "Are there any celebrities you think you would really get along with?": true,
    "What themes are coming up in your life lately?": true,
};

let button = document.getElementById("get");
let sfwbutton = document.getElementById("getsfw");
let nsfwbutton = document.getElementById("getnsfw");

let result = document.getElementById("result");

let qkeys = Object.keys(questions);
let qvals = Object.values(questions);

button.onclick = function() {
    result.innerText = qkeys[qkeys.length * Math.random() << 0];
}

sfwbutton.onclick = function() {
    let val = false;
    let key = "";
    while (val === false) {
        key = qkeys[qkeys.length * Math.random() << 0];
        val = questions[key];
    }

    result.innerText = key;
}

nsfwbutton.onclick = function() {
    let val = true;
    let key = "";
    while (val === true) {
        key = qkeys[qkeys.length * Math.random() << 0];
        val = questions[key];
    }

    result.innerText = key;
}
