import { useState } from "react";
import "./App.css";

const games = [
  { id: "memory", name: "Memory Match", icon: "🧠", color: "#ffe0ed" },
  { id: "tic", name: "Tic Tac Toe", icon: "⭕", color: "#e1e5ff" },
  { id: "rps", name: "Rock Paper Scissors", icon: "✊", color: "#ffe9c9" },
  { id: "number", name: "Guess Number", icon: "🔢", color: "#d9f7e9" },
  { id: "math", name: "Math Quiz", icon: "➕", color: "#f1e0ff" },
  { id: "color", name: "Color Match", icon: "🎨", color: "#ffdfdc" },
  { id: "mole", name: "Whack a Mole", icon: "🐹", color: "#e5f2ce" },
  { id: "stars", name: "Catch Stars", icon: "⭐", color: "#fff0b9" },
  { id: "simon", name: "Simon Says", icon: "🎵", color: "#d8f0ff" },
  { id: "word", name: "Word Scramble", icon: "🔤", color: "#ffe0e0" },
];

function MemoryGame() {
  const emojis = ["🐶", "🐱", "🦋", "🐸", "🍎", "🍓"];
  const [cards, setCards] = useState(() =>
    [...emojis, ...emojis].sort(() => Math.random() - 0.5)
  );
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  function choose(index) {
    if (selected.includes(index) || matched.includes(index) || selected.length === 2) return;

    const next = [...selected, index];
    setSelected(next);

    if (next.length === 2) {
      setMoves(m => m + 1);

      if (cards[next[0]] === cards[next[1]]) {
        setMatched(old => [...old, ...next]);
        setSelected([]);
      } else {
        setTimeout(() => setSelected([]), 800);
      }
    }
  }

  function restart() {
    setCards([...emojis, ...emojis].sort(() => Math.random() - 0.5));
    setSelected([]);
    setMatched([]);
    setMoves(0);
  }

  return (
    <div className="game-content">
      <h2>🧠 Memory Match</h2>
      <p>Find all matching emoji pairs!</p>
      <h3>Moves: {moves} | Matches: {matched.length / 2}/6</h3>
      <div className="memory-grid">
        {cards.map((card, i) => (
          <button className="memory-card" key={i} onClick={() => choose(i)}>
            {selected.includes(i) || matched.includes(i) ? card : "❔"}
          </button>
        ))}
      </div>
      {matched.length === 12 && <h2>🎉 You Won!</h2>}
      <button className="play-btn" onClick={restart}>🔄 Restart</button>
    </div>
  );
}

function TicGame() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [turn, setTurn] = useState("X");

  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  const winner = wins.find(line =>
    board[line[0]] &&
    board[line[0]] === board[line[1]] &&
    board[line[1]] === board[line[2]]
  );

  function play(i) {
    if (board[i] || winner || board.every(Boolean)) return;
    const next = [...board];
    next[i] = turn;
    setBoard(next);
    setTurn(turn === "X" ? "O" : "X");
  }

  return (
    <div className="game-content">
      <h2>⭕ Tic Tac Toe</h2>
      <h3>{winner ? `${board[winner[0]]} Wins! 🎉` : board.every(Boolean) ? "It's a Draw!" : `${turn}'s Turn`}</h3>
      <div className="tic-grid">
        {board.map((v, i) => (
          <button key={i} onClick={() => play(i)}>{v}</button>
        ))}
      </div>
      <button className="play-btn" onClick={() => {setBoard(Array(9).fill(""));setTurn("X");}}>Restart</button>
    </div>
  );
}

function RPSGame() {
  const [result, setResult] = useState("Choose your move!");
  const [score, setScore] = useState(0);
  const choices = ["✊", "✋", "✌️"];

  function play(user) {
    const computer = choices[Math.floor(Math.random() * 3)];
    if (user === computer) setResult(`You: ${user} | Computer: ${computer} — Draw!`);
    else if (
      (user === "✊" && computer === "✌️") ||
      (user === "✋" && computer === "✊") ||
      (user === "✌️" && computer === "✋")
    ) {
      setResult(`You: ${user} | Computer: ${computer} — You Win! 🎉`);
      setScore(s => s + 1);
    } else {
      setResult(`You: ${user} | Computer: ${computer} — Try Again!`);
    }
  }

  return (
    <div className="game-content">
      <h2>✊ Rock Paper Scissors</h2>
      <h3>Your Score: {score}</h3>
      <div className="choice-row">
        {choices.map(c => <button key={c} onClick={() => play(c)}>{c}</button>)}
      </div>
      <h3>{result}</h3>
      <button className="play-btn" onClick={() => {setScore(0);setResult("Choose your move!");}}>Restart</button>
    </div>
  );
}

function NumberGame() {
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 20) + 1);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Guess a number between 1 and 20!");
  const [won, setWon] = useState(false);

  function check() {
    const n = Number(guess);
    if (!guess || n < 1 || n > 20) {
      setMessage("Enter a number from 1 to 20.");
    } else if (n === target) {
      setMessage("🎉 Correct! You Won!");
      setWon(true);
    } else {
      setMessage(n < target ? "Too low! Try a bigger number." : "Too high! Try a smaller number.");
    }
  }

  function restart() {
    setTarget(Math.floor(Math.random() * 20) + 1);
    setGuess("");
    setMessage("Guess a number between 1 and 20!");
    setWon(false);
  }

  return (
    <div className="game-content">
      <h2>🔢 Guess the Number</h2>
      <p>{message}</p>
      <input type="number" min="1" max="20" value={guess} onChange={e => setGuess(e.target.value)} />
      <button className="play-btn" onClick={check} disabled={won}>Check</button>
      <button className="play-btn" onClick={restart}>Restart</button>
    </div>
  );
}

function MathGame() {
  const [a, setA] = useState(5);
  const [b, setB] = useState(3);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Solve the sum!");

  function check() {
    if (answer === "") return;
    if (Number(answer) === a + b) {
      setScore(s => s + 1);
      setMessage("Correct! 🎉");
    } else {
      setMessage(`Wrong! Answer: ${a + b}`);
    }
    setAnswer("");
    setA(Math.floor(Math.random() * 20) + 1);
    setB(Math.floor(Math.random() * 20) + 1);
  }

  return (
    <div className="game-content">
      <h2>➕ Math Quiz</h2>
      <h3>Score: {score}</h3>
      <h1>{a} + {b} = ?</h1>
      <input type="number" value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Your answer" />
      <button className="play-btn" onClick={check}>Submit</button>
      <p>{message}</p>
      <button className="play-btn" onClick={() => {setScore(0);setMessage("Solve the sum!");}}>Reset Score</button>
    </div>
  );
}

function ColorGame() {
  const colors = ["Red", "Blue", "Green", "Yellow", "Purple", "Orange"];
  const [target, setTarget] = useState(() => colors[Math.floor(Math.random() * colors.length)]);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Find the correct color!");

  function choose(c) {
    if (c === target) {
      setScore(s => s + 1);
      setMessage("Correct! 🎉");
    } else {
      setMessage("Oops! Try again.");
    }
    setTarget(colors[Math.floor(Math.random() * colors.length)]);
  }

  return (
    <div className="game-content">
      <h2>🎨 Color Match</h2>
      <h3>Score: {score}</h3>
      <p>Find this color:</p>
      <h1>{target}</h1>
      <div className="color-grid">
        {colors.map(c => <button key={c} style={{background:c.toLowerCase()}} onClick={() => choose(c)}>{c}</button>)}
      </div>
      <p>{message}</p>
    </div>
  );
}

function MoleGame() {
  const [active, setActive] = useState(() => Math.floor(Math.random() * 9));
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);

  function hit(i) {
    if (i !== active) return;
    setScore(s => s + 1);
    setHits(h => h + 1);
    setActive(Math.floor(Math.random() * 9));
  }

  return (
    <div className="game-content">
      <h2>🐹 Whack a Mole</h2>
      <h3>Score: {score}</h3>
      <p>Tap the mole as quickly as you can!</p>
      <div className="mole-grid">
        {Array.from({length:9}, (_,i) => (
          <button key={i} onClick={() => hit(i)}>{i === active ? "🐹" : "🕳️"}</button>
        ))}
      </div>
      <button className="play-btn" onClick={() => {setScore(0);setHits(0);setActive(Math.floor(Math.random()*9));}}>Restart</button>
    </div>
  );
}

function StarsGame() {
  const [stars, setStars] = useState(() =>
    Array.from({length:12}, (_,i) => i)
  );
  const [score, setScore] = useState(0);

  function collect(i) {
    setStars(old => old.filter(s => s !== i));
    setScore(s => s + 1);
  }

  function restart() {
    setStars(Array.from({length:12}, (_,i) => i));
    setScore(0);
  }

  return (
    <div className="game-content">
      <h2>⭐ Catch the Stars</h2>
      <h3>Stars Collected: {score}/12</h3>
      <p>Click every star to collect it!</p>
      <div className="stars-grid">
        {stars.map(s => <button key={s} onClick={() => collect(s)}>⭐</button>)}
      </div>
      {stars.length === 0 && <h2>🌟 Amazing! All stars collected!</h2>}
      <button className="play-btn" onClick={restart}>Restart</button>
    </div>
  );
}

function SimonGame() {
  const [sequence, setSequence] = useState([]);
  const [level, setLevel] = useState(0);
  const [message, setMessage] = useState("Press Start to play!");
  const [started, setStarted] = useState(false);

  function start() {
    setSequence([]);
    setLevel(0);
    setStarted(true);
    setMessage("Watch the sequence, then repeat it!");
    setTimeout(() => {
      setSequence([Math.floor(Math.random() * 4)]);
      setLevel(1);
    }, 300);
  }

  function press(i) {
    if (!started || !sequence.length) return;
    if (sequence[0] !== i) {
      setMessage("Game Over! Press Start to try again.");
      setStarted(false);
      return;
    }
    const next = [...sequence, Math.floor(Math.random() * 4)];
    setSequence(next);
    setLevel(l => l + 1);
    setMessage("Correct! Follow the new sequence.");
  }

  const colors = ["🔴","🔵","🟢","🟡"];

  return (
    <div className="game-content">
      <h2>🎵 Simon Says</h2>
      <h3>Level: {level}</h3>
      <p>{message}</p>
      <div className="simon-grid">
        {colors.map((c,i) => <button key={i} onClick={() => press(i)}>{c}</button>)}
      </div>
      <button className="play-btn" onClick={start}>Start / Restart</button>
    </div>
  );
}

function WordGame() {
  const words = ["APPLE", "TIGER", "MANGO", "HOUSE", "PANDA", "CLOUD"];
  const [word, setWord] = useState(() => words[Math.floor(Math.random()*words.length)]);
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("Unscramble the word!");

  const scrambled = word.split("").sort(() => Math.random() - 0.5).join("");

  function check() {
    if (answer.toUpperCase() === word) {
      setMessage("Correct! 🎉");
    } else {
      setMessage("Not correct. Try again!");
    }
  }

  function next() {
    setWord(words[Math.floor(Math.random()*words.length)]);
    setAnswer("");
    setMessage("Unscramble the word!");
  }

  return (
    <div className="game-content">
      <h2>🔤 Word Scramble</h2>
      <p>Arrange these letters:</p>
      <h1 className="scramble">{scrambled}</h1>
      <input value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Type the word" />
      <button className="play-btn" onClick={check}>Check</button>
      <button className="play-btn" onClick={next}>Next Word</button>
      <p>{message}</p>
    </div>
  );
}

const components = {
  memory: MemoryGame,
  tic: TicGame,
  rps: RPSGame,
  number: NumberGame,
  math: MathGame,
  color: ColorGame,
  mole: MoleGame,
  stars: StarsGame,
  simon: SimonGame,
  word: WordGame,
};

export default function App() {
  const [activeGame, setActiveGame] = useState(null);
  const Game = activeGame ? components[activeGame] : null;

  return (
    <main className="app">
      <header className="topbar">
        <h1>🎮 PlayNJoy</h1>
        <span>Fun Learning Games</span>
      </header>

      {!activeGame ? (
        <>
          <section className="heading">
            <h1>Let's Play! 🌈</h1>
            <p>Choose your favourite game and have fun!</p>
          </section>
          <section className="game-list">
            {games.map(game => (
              <button
                className="game-card"
                key={game.id}
                style={{background:game.color}}
                onClick={() => setActiveGame(game.id)}
              >
                <span className="game-icon">{game.icon}</span>
                <h2>{game.name}</h2>
                <span className="open-label">PLAY NOW →</span>
              </button>
            ))}
          </section>
        </>
      ) : (
        <section className="game-page">
          <button className="back-btn" onClick={() => setActiveGame(null)}>
            ← Back to Games
          </button>
          <Game key={activeGame} />
        </section>
      )}
    </main>
  );
}