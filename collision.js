(function (root) {
  'use strict';
  function isValidRectangle(rectangle) {
    return Boolean(rectangle) &&
      Number.isFinite(rectangle.x) && Number.isFinite(rectangle.y) &&
      Number.isFinite(rectangle.width) && Number.isFinite(rectangle.height) &&
      rectangle.width > 0 && rectangle.height > 0;
  }
  function rectangleEdges(rectangle) {
    if (!isValidRectangle(rectangle)) return null;
    return {
      left: rectangle.x - rectangle.width / 2,
      right: rectangle.x + rectangle.width / 2,
      top: rectangle.y - rectangle.height / 2,
      bottom: rectangle.y + rectangle.height / 2
    };
  }
  function rectanglesOverlap(a, b) {
    const first = rectangleEdges(a);
    const second = rectangleEdges(b);
    return Boolean(first && second && first.left < second.right &&
      first.right > second.left && first.top < second.bottom &&
      first.bottom > second.top);
  }
  function intersectionRectangle(a, b) {
    const first = rectangleEdges(a);
    const second = rectangleEdges(b);
    if (!first || !second) return null;
    const left = Math.max(first.left, second.left);
    const right = Math.min(first.right, second.right);
    const top = Math.max(first.top, second.top);
    const bottom = Math.min(first.bottom, second.bottom);
    if (left >= right || top >= bottom) return null;
    return {
      x: (left + right) / 2,
      y: (top + bottom) / 2,
      width: right - left,
      height: bottom - top
    };
  }
  function containsPoint(rectangle, point) {
    const edges = rectangleEdges(rectangle);
    if (!edges || !point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) return false;
    return point.x >= edges.left && point.x <= edges.right &&
      point.y >= edges.top && point.y <= edges.bottom;
  }
  function minimumTranslationVector(a, b) {
    if (!rectanglesOverlap(a, b)) return null;
    const first = rectangleEdges(a);
    const second = rectangleEdges(b);
    const left = second.left - first.right;
    const right = second.right - first.left;
    const up = second.top - first.bottom;
    const down = second.bottom - first.top;
    const x = Math.abs(left) <= Math.abs(right) ? left : right;
    const y = Math.abs(up) <= Math.abs(down) ? up : down;
    return Math.abs(x) <= Math.abs(y) ? { x, y: 0 } : { x: 0, y };
  }
  function overlapArea(a, b) {
    const overlap = intersectionRectangle(a, b);
    return overlap ? overlap.width * overlap.height : 0;
  }
  function translateRectangle(rectangle, delta) {
    if (!isValidRectangle(rectangle) || !delta || !Number.isFinite(delta.x) || !Number.isFinite(delta.y)) return null;
    return {
      x: rectangle.x + delta.x,
      y: rectangle.y + delta.y,
      width: rectangle.width,
      height: rectangle.height
    };
  }
  function clampRectangle(rectangle, bounds) {
    const rectangleBounds = rectangleEdges(rectangle);
    const containerBounds = rectangleEdges(bounds);
    if (!rectangleBounds || !containerBounds || rectangle.width > bounds.width || rectangle.height > bounds.height) return null;
    const minimumX = containerBounds.left + rectangle.width / 2;
    const maximumX = containerBounds.right - rectangle.width / 2;
    const minimumY = containerBounds.top + rectangle.height / 2;
    const maximumY = containerBounds.bottom - rectangle.height / 2;
    return {
      x: Math.min(Math.max(rectangle.x, minimumX), maximumX),
      y: Math.min(Math.max(rectangle.y, minimumY), maximumY),
      width: rectangle.width,
      height: rectangle.height
    };
  }
  root.overlapArea = overlapArea;
  root.rectanglesOverlap = rectanglesOverlap;
  root.isValidRectangle = isValidRectangle;
  root.rectangleEdges = rectangleEdges;
  root.intersectionRectangle = intersectionRectangle;
  root.containsPoint = containsPoint;
  root.minimumTranslationVector = minimumTranslationVector;
  root.translateRectangle = translateRectangle;
  root.clampRectangle = clampRectangle;
  if (typeof module !== 'undefined') module.exports = { isValidRectangle, rectangleEdges, rectanglesOverlap, intersectionRectangle, containsPoint, minimumTranslationVector, overlapArea, translateRectangle, clampRectangle };
})(typeof globalThis !== 'undefined' ? globalThis : this);
