export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

export function isOppositeDirection(a, b) {
  return a.x === -b.x && a.y === -b.y;
}

export function createInitialState(gridSize = 16, rng = Math.random) {
  const center = Math.floor(gridSize / 2);
  const snake = [
    { x: center, y: center },
    { x: center - 1, y: center },
    { x: center - 2, y: center }
  ];

  return {
    gridSize,
    snake,
    direction: DIRECTIONS.right,
    food: placeFood(snake, gridSize, rng),
    bird: null,
    flowersEaten: 0,
    score: 0,
    gameOver: false
  };
}

export function normalizeDirectionInput(currentDirection, requestedDirection) {
  if (!requestedDirection) {
    return currentDirection;
  }

  if (isOppositeDirection(currentDirection, requestedDirection)) {
    return currentDirection;
  }

  return requestedDirection;
}

export function nextState(state, requestedDirection, rng = Math.random) {
  if (state.gameOver) {
    return state;
  }

  const bird = state.bird ?? null;
  const flowersEaten = state.flowersEaten ?? 0;
  const direction = normalizeDirectionInput(state.direction, requestedDirection);
  const head = state.snake[0];
  const newHead = {
    x: head.x + direction.x,
    y: head.y + direction.y
  };

  const ateFood =
    Boolean(state.food) &&
    newHead.x === state.food.x &&
    newHead.y === state.food.y;
  const ateBird =
    Boolean(bird) &&
    newHead.x === bird.x &&
    newHead.y === bird.y;
  const grew = ateFood || ateBird;
  const currentBody = grew ? state.snake : state.snake.slice(0, -1);

  if (hitsBoundary(newHead, state.gridSize) || hitsSnake(newHead, currentBody)) {
    return {
      ...state,
      direction,
      gameOver: true
    };
  }

  const nextSnake = [newHead, ...currentBody];

  if (!ateFood && !ateBird) {
    return {
      ...state,
      snake: nextSnake,
      direction
    };
  }

  const nextFlowersEaten = flowersEaten + (ateFood ? 1 : 0);
  const nextScore = state.score + (ateFood ? 1 : 0) + (ateBird ? 10 : 0);
  let nextBird = ateBird ? null : bird;
  let nextFood = state.food;

  if (ateFood) {
    nextFood = placeFood(nextSnake, state.gridSize, rng, nextBird ? [nextBird] : []);
    if (nextFlowersEaten > 0 && nextFlowersEaten % 5 === 0 && !nextBird) {
      nextBird = placeFood(
        nextSnake,
        state.gridSize,
        rng,
        nextFood ? [nextFood] : []
      );
    }
  }

  return {
    ...state,
    snake: nextSnake,
    direction,
    food: nextFood,
    bird: nextBird,
    flowersEaten: nextFlowersEaten,
    score: nextScore
  };
}

export function placeFood(
  snake,
  gridSize,
  rng = Math.random,
  blockedPositions = []
) {
  const occupied = new Set(snake.map((segment) => `${segment.x},${segment.y}`));
  blockedPositions.forEach((position) => {
    occupied.add(`${position.x},${position.y}`);
  });
  const freeCells = [];

  for (let y = 0; y < gridSize; y += 1) {
    for (let x = 0; x < gridSize; x += 1) {
      const key = `${x},${y}`;
      if (!occupied.has(key)) {
        freeCells.push({ x, y });
      }
    }
  }

  if (freeCells.length === 0) {
    return null;
  }

  const index = Math.floor(rng() * freeCells.length);
  return freeCells[index];
}

export function hitsBoundary(position, gridSize) {
  return (
    position.x < 0 ||
    position.y < 0 ||
    position.x >= gridSize ||
    position.y >= gridSize
  );
}

export function hitsSnake(position, snake) {
  return snake.some((segment) => segment.x === position.x && segment.y === position.y);
}
