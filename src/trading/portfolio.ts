// Tracks positions

export class Portfolio {
  private positions: any[] = [];

  add(position: any) {
    this.positions.push(position);
  }

  list() {
    return this.positions;
  }
}
