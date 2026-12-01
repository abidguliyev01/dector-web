/**
 * Hand-placed percentage coordinates (0–100) for illustrative SVG overlays.
 * Adjust x, y, w, h, and keypoint percentages here to fine-tune alignment.
 */

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface StudentPoseOverlay {
  readonly id: string;
  readonly seatLabel: string;
  readonly confidence: string;
  readonly box: {
    readonly x: number;
    readonly y: number;
    readonly w: number;
    readonly h: number;
  };
  /** Top-down upper-body skeleton keypoints in viewport % */
  readonly keypoints: {
    readonly head: Point2D;
    readonly shoulderL: Point2D;
    readonly shoulderR: Point2D;
    readonly elbowL: Point2D;
    readonly elbowR: Point2D;
    readonly handL: Point2D;
    readonly handR: Point2D;
  };
  readonly flagged?: boolean;
}

export const EDS_STUDENTS: readonly StudentPoseOverlay[] = [
  {
    id: "seat-a2",
    seatLabel: "Seat A2",
    confidence: "0.94",
    box: { x: 31.8, y: 2.0, w: 10.2, h: 18.0 },
    keypoints: {
      head: { x: 36.9, y: 6.2 },
      shoulderL: { x: 34.1, y: 9.2 },
      shoulderR: { x: 39.7, y: 9.2 },
      elbowL: { x: 32.8, y: 12.6 },
      elbowR: { x: 41.0, y: 12.6 },
      handL: { x: 35.2, y: 15.6 },
      handR: { x: 38.6, y: 15.6 },
    },
  },
  {
    id: "seat-b3",
    seatLabel: "Seat B3",
    confidence: "0.95",
    flagged: true,
    box: { x: 45.0, y: 21.8, w: 10.2, h: 18.2 },
    keypoints: {
      head: { x: 50.1, y: 26.2 },
      shoulderL: { x: 47.4, y: 29.4 },
      shoulderR: { x: 52.8, y: 29.4 },
      elbowL: { x: 46.2, y: 32.8 },
      elbowR: { x: 54.0, y: 32.8 },
      handL: { x: 48.5, y: 35.8 },
      handR: { x: 51.7, y: 35.8 },
    },
  },
  {
    id: "seat-b4",
    seatLabel: "Seat B4",
    confidence: "0.96",
    flagged: true,
    box: { x: 58.2, y: 21.8, w: 10.2, h: 18.2 },
    keypoints: {
      head: { x: 63.3, y: 26.2 },
      shoulderL: { x: 60.5, y: 29.4 },
      shoulderR: { x: 66.0, y: 29.4 },
      elbowL: { x: 59.3, y: 32.8 },
      elbowR: { x: 67.2, y: 32.8 },
      handL: { x: 61.6, y: 35.8 },
      handR: { x: 64.9, y: 35.8 },
    },
  },
  {
    id: "seat-c2",
    seatLabel: "Seat C2",
    confidence: "0.95",
    box: { x: 31.8, y: 41.2, w: 10.2, h: 18.0 },
    keypoints: {
      head: { x: 36.9, y: 45.4 },
      shoulderL: { x: 34.2, y: 48.6 },
      shoulderR: { x: 39.6, y: 48.6 },
      elbowL: { x: 33.0, y: 52.0 },
      elbowR: { x: 40.8, y: 52.0 },
      handL: { x: 35.2, y: 55.0 },
      handR: { x: 38.6, y: 55.0 },
    },
  },
  {
    id: "seat-c5",
    seatLabel: "Seat C5",
    confidence: "0.93",
    box: { x: 71.4, y: 41.2, w: 10.2, h: 18.0 },
    keypoints: {
      head: { x: 76.5, y: 45.4 },
      shoulderL: { x: 73.8, y: 48.6 },
      shoulderR: { x: 79.2, y: 48.6 },
      elbowL: { x: 72.6, y: 52.0 },
      elbowR: { x: 80.4, y: 52.0 },
      handL: { x: 74.9, y: 55.0 },
      handR: { x: 78.1, y: 55.0 },
    },
  },
  {
    id: "seat-d3",
    seatLabel: "Seat D3",
    confidence: "0.95",
    box: { x: 45.0, y: 60.8, w: 10.2, h: 18.0 },
    keypoints: {
      head: { x: 50.1, y: 65.0 },
      shoulderL: { x: 47.5, y: 68.2 },
      shoulderR: { x: 52.7, y: 68.2 },
      elbowL: { x: 46.4, y: 71.6 },
      elbowR: { x: 53.8, y: 71.6 },
      handL: { x: 48.6, y: 74.6 },
      handR: { x: 51.6, y: 74.6 },
    },
  },
];

export interface ShlTrackWaypoint {
  /** Timeline timestamp in seconds */
  readonly time: number;
  /** Center of tracked subject bounding box in viewport % */
  readonly cx: number;
  readonly cy: number;
  readonly w: number;
  readonly h: number;
}

export interface ShlStaticSubject {
  readonly id: string;
  readonly label: string;
  readonly box: {
    readonly x: number;
    readonly y: number;
    readonly w: number;
    readonly h: number;
  };
}

export const SHL_STATIC_SUBJECTS: readonly ShlStaticSubject[] = [
  {
    id: "floor-subject-1",
    label: "person 0.96",
    box: { x: 29.2, y: 27.5, w: 6.2, h: 15.8 },
  },
  {
    id: "floor-subject-2",
    label: "person 0.98",
    box: { x: 31.4, y: 45.2, w: 7.4, h: 25.0 },
  },
  {
    id: "floor-subject-3",
    label: "person 0.85",
    box: { x: 62.6, y: 18.8, w: 4.0, h: 12.2 },
  },
];

/**
 * Primary tracked subject path across the retail shopping centre viewport (Zone B right aisle):
 * 0s: enters upper right aisle -> 3.2s: picks up item from shelf -> 6.4s: arrives at self-checkout 7 vector.
 */
export const SHL_TRACK_WAYPOINTS: readonly ShlTrackWaypoint[] = [
  { time: 0.0, cx: 74.8, cy: 31.5, w: 5.8, h: 15.5 },
  { time: 3.2, cx: 75.2, cy: 36.2, w: 6.2, h: 17.5 },
  { time: 6.4, cx: 71.2, cy: 55.2, w: 7.6, h: 26.8 },
  { time: 11.0, cx: 71.2, cy: 55.8, w: 7.8, h: 27.0 },
];

export const SHL_PICKUP_MARKER: Point2D = { x: 76.4, y: 34.0 };

export interface CheckoutStation {
  readonly id: number;
  readonly label: string;
  readonly defaultStatus: string;
}

export const SHL_CHECKOUT_STATIONS: readonly CheckoutStation[] = Array.from(
  { length: 10 },
  (_, index) => ({
    id: index + 1,
    label: `SC-${String(index + 1).padStart(2, "0")}`,
    defaultStatus: index + 1 === 7 ? "ACTIVE" : index % 3 === 0 ? "IDLE" : "OK",
  })
);
