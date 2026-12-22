const WORDS = `lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor
incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation
ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit
voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non
proident sunt culpa qui officia deserunt mollit anim id est laborum curabitur pretium
tincidunt lacus nunc pulvinar sapien ligula viverra mauris orci varius natoque penatibus
magnis dis parturient montes nascetur ridiculus mus fusce fermentum odio nec arcu vivamus
porta augue felis vitae suscipit massa tristique faucibus integer feugiat scelerisque
eleifend donec pharetra vehicula ornare quam vulputate dignissim suspendisse potenti`
  .split(/\s+/);

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = () => WORDS[rand(0, WORDS.length - 1)];
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const words = (n) => Array.from({ length: n }, pick).join(' ');

const sentence = () => {
  const parts = [words(rand(4, 9))];
  if (Math.random() < 0.4) parts.push(words(rand(3, 7)));
  return `${capitalize(parts.join(', '))}.`;
};

const paragraph = () => Array.from({ length: rand(3, 6) }, sentence).join(' ');

export const generators = {
  heading: () => capitalize(words(rand(3, 7))),
  sentence,
  paragraphs: (count) => Array.from({ length: count }, paragraph).join('\n\n'),
};

export const generate = (type, count = 1) => generators[type](count);
