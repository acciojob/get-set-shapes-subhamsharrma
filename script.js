class Rectangle {
  constructor(width, height) {
    this._width = width;
    this._height = height;
  }

  // getter for width
  get width() {
    return this._width;
  }

  // getter for height
  get height() {
    return this._height;
  }

  // method to calculate area
  getArea() {
    return this._width * this._height;
  }
}

class Square extends Rectangle {
  constructor(side) {
    // call parent constructor
    super(side, side);
    this._side = side;
  }

  // method to calculate perimeter
  getPerimeter() {
    return 4 * this._side;
  }
}
