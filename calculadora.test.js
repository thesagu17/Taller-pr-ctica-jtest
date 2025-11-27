const { suma, resta, division, multiplicacion } = require('./calculadora');

test('suma 2 + 3 = 5', () => {
  expect(suma(2, 3)).toBe(5);
});

test('resta 5 - 2 = 3', () => {
  expect(resta(5, 2)).toBe(3);
});

test('multiplicación 4 * 3 = 12', () => {
  expect(multiplicacion(4, 3)).toBe(12);
});

test('división 10 / 2 = 5', () => {
  expect(division(10, 2)).toBe(5);
});

test('división por cero lanza error', () => {
  expect(() => division(5, 0)).toThrow("División por cero");
});

// Test simple opcional
test("prueba básica", () => {
  expect(1 + 1).toBe(2);
});
