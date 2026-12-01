// Text for the site.

// ✏️ PASSWORD for the skater-girl folder on the first screen.
// Only its SHA-256 hash is stored, since the repo is public. To change it:
//   printf %s 'new-password' | shasum -a 256   (lowercase; spaces at the ends are ignored)
export const FOLDER_PASSWORD_SHA256 = 'dd388fe3b61c3b693b062c5a4461e14972d202c630eb582b8705eec50052f004';
export const WRONG_PASSWORD = "This folder isn't for you";
// the old password gets its own hint
export const OLD_PASSWORD = 'alix';
export const OLD_PASSWORD_MESSAGE = 'ask the admin for the updated password.';

// ✏️ WRITE YOUR MESSAGE HERE
// Each string is one line. They type out one after another.
// Use '' for an empty line (a pause + a gap between paragraphs).
export const MESSAGE = [
  'Hi Alix,',
  '',
  "I know you would've wanted a hand written letter and getting it handed in-person, I would've wanted it that way aswell. But I think the timeline of how we developed has kind of put a wrench into those plans.",
  '',
  "Alix, you are the most beautiful person I've had the pleasure to have met. Your patience, intelligence, and care are features that anyone wants in their own life. To me I fell for the pure candidness of you. It wasn't the big gestures, the big signs you've thrown my way for affection, it was the in-between seconds when you didn't know I was watching. I fell for the way you turn your head and sigh. I fell for the cab rides back to your place, hugging onto my arm with the silence that murmured a million words. I fell for your squint and your sticking tongue out.",
  '',
  "Candidness means there is no armour between us. With you, I don't have to guess, and I don't have to perform. Your honesty is a safe harbor. When you tell me the truth-even when it's messy, tired, or unsure- it is the most romantic thing I have ever known. It tells me that you trust me enough to be completely, beautifully unfinished. While I know there's more for us to figure out about ourselves and each other. I am happy to be by your side for the rest of time, hoping to fight every battle togehter.",
  '',
  'I hope you feel the same for me.',
  '',
  'Alix, I want us to be something more.',
];

// ✏️ THE QUESTION, typed out at the bottom after the message
export const QUESTION = 'Do you want to be my girlfriend?';

// ✏️ WHAT SHOWS UP WHEN SHE CLICKS "yes"
export const YES_MESSAGE = ['yippie!!!', 'you mean the world to me;;; '];

// ✏️ AFTER THIS MANY "no" CLICKS, show NO_MESSAGE and go back to the alix folder
export const NO_LIMIT = 3;
export const NO_MESSAGE = 'ok...';

// Typing speed tuning (milliseconds)
export const TYPING = {
  charDelay: 30, // time between each letter
  lineDelay: 500, // pause after each line
  punctuationDelay: 250, // extra pause after . , ! ?
};
