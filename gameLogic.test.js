import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DIRECTIONS,
  createInitialState,
  nextState,
  placeFood,
  hitsBoundary,
  hitsSnake
} from '../src/gameLogic.js';

test('snake moves one cell in current direction', () => {
  const state = createInitialState(10, () => 0);
  const next = nextState(state, null, () => 0);

  assert.deepEqual(next.snake[0], {
    x: state.snake[0].x + 1,
    y: state.snake[0].y
  });
  assert.equal(next.score, 0);
  assert.equal(next.gameOver, false);
  assert.equal(next.bird, null);
});

test('snake grows and score increments after eating food', () => {
  const state = {
    gridSize: 8,
    snake: [
      { x: 3, y: 3 },
      { x: 2, y: 3 },
      { x: 1, y: 3 }
    ],
    direction: DIRECTIONS.right,
    food: { x: 4, y: 3 },
    bird: null,
    flowersEaten: 0,
    score: 0,
    gameOver: false
  };

  const next = nextState(state, null, () => 0);

  assert.equal(next.snake.length, 4);
  assert.equal(next.score, 1);
  assert.equal(next.flowersEaten, 1);
  assert.deepEqual(next.snake[0], { x: 4, y: 3 });
});

test('opposite direction input is ignored', () => {
  const state = {
    gridSize: 8,
    snake: [
      { x: 3, y: 3 },
      { x: 2, y: 3 },
      { x: 1, y: 3 }
    ],
    direction: DIRECTIONS.right,
    food: { x: 7, y: 7 },
    bird: null,
    flowersEaten: 0,
    score: 0,
    gameOver: false
  };

  const next = nextState(state, DIRECTIONS.left, () => 0);

  assert.deepEqual(next.snake[0], { x: 4, y: 3 });
});

test('boundary collision sets game over', () => {
  const state = {
    gridSize: 5,
    snake: [{ x: 4, y: 1 }],
    direction: DIRECTIONS.right,
    food: { x: 0, y: 0 },
    bird: null,
    flowersEaten: 0,
    score: 0,
    gameOver: false
  };

  const next = nextState(state, null, () => 0);
  assert.equal(next.gameOver, true);
});

test('self collision sets game over', () => {
  const state = {
    gridSize: 6,
    snake: [
      { x: 2, y: 2 },
      { x: 3, y: 2 },
      { x: 3, y: 3 },
      { x: 2, y: 3 }
    ],
    direction: DIRECTIONS.up,
    food: { x: 0, y: 0 },
    bird: null,
    flowersEaten: 0,
    score: 0,
    gameOver: false
  };

  const next = nextState(state, DIRECTIONS.right, () => 0);
  assert.equal(next.gameOver, true);
});

test('placeFood never returns an occupied cell', () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: 1 }
  ];

  const food = placeFood(snake, 3, () => 0);
  assert.notEqual(`${food.x},${food.y}`, '0,0');
  assert.notEqual(`${food.x},${food.y}`, '1,0');
  assert.notEqual(`${food.x},${food.y}`, '0,1');
});

test('helpers detect boundaries and snake collisions', () => {
  assert.equal(hitsBoundary({ x: -1, y: 0 }, 5), true);
  assert.equal(hitsBoundary({ x: 2, y: 2 }, 5), false);
  assert.equal(hitsSnake({ x: 1, y: 1 }, [{ x: 1, y: 1 }]), true);
  assert.equal(hitsSnake({ x: 2, y: 1 }, [{ x: 1, y: 1 }]), false);
});

test('bird spawns after every 5th flower', () => {
  const state = {
    gridSize: 6,
    snake: [
      { x: 2, y: 2 },
      { x: 1, y: 2 },
      { x: 0, y: 2 }
    ],
    direction: DIRECTIONS.right,
    food: { x: 3, y: 2 },
    bird: null,
    flowersEaten: 4,
    score: 4,
    gameOver: false
  };

  const next = nextState(state, null, () => 0);

  assert.equal(next.score, 5);
  assert.equal(next.flowersEaten, 5);
  assert.ok(next.bird);
  assert.notDeepEqual(next.bird, next.food);
});

test('eating bird gives 10 points and removes bird', () => {
  const state = {
    gridSize: 8,
    snake: [
      { x: 3, y: 3 },
      { x: 2, y: 3 },
      { x: 1, y: 3 }
    ],
    direction: DIRECTIONS.right,
    food: { x: 7, y: 7 },
    bird: { x: 4, y: 3 },
    flowersEaten: 5,
    score: 5,
    gameOver: false
  };

  const next = nextState(state, null, () => 0);

  assert.equal(next.score, 15);
  assert.equal(next.flowersEaten, 5);
  assert.equal(next.bird, null);
  assert.equal(next.snake.length, state.snake.length + 1);
});
