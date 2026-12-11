import { describe, expect, it } from "vitest";

import {
  countdownTo,
  googleCalendarUrl,
  GROOM_FAMILY,
  icsContent,
  MUHURAT_MS,
  REGARDS,
  VENUES,
} from "@/lib/wedding";

describe("wedding timing", () => {
  it("sets Saat Phere at 6:00 PM IST on 31 January 2027", () => {
    expect(new Date(MUHURAT_MS).toISOString()).toBe("2027-01-31T12:30:00.000Z");
  });

  it("counts down days, hours, minutes and seconds", () => {
    const now = MUHURAT_MS - (2 * 86_400 + 3 * 3600 + 4 * 60 + 5) * 1000;
    expect(countdownTo(MUHURAT_MS, now)).toEqual({
      days: 2,
      hours: 3,
      minutes: 4,
      seconds: 5,
      done: false,
    });
  });

  it("stops at zero after the muhurat", () => {
    expect(countdownTo(MUHURAT_MS, MUHURAT_MS + 1000).done).toBe(true);
  });

  it("puts the muhurat into calendar files", () => {
    expect(icsContent()).toContain("DTSTART:20270131T123000Z");
    expect(googleCalendarUrl()).toContain("20270131T123000Z%2F20270131T173000Z");
  });
});

describe("destination order", () => {
  it("shows Haldi Mehendi Sangeet, then Shubh Vivah, then Reception", () => {
    expect(VENUES.map((venue) => venue.name)).toEqual([
      "Hotel Ekta International",
      "The Wedding Bells",
      "Dulhan Banquet Hall",
    ]);
  });
  it("keeps the marriage calendar at The Wedding Bells after reordering", () => {
    expect(new URL(googleCalendarUrl()).searchParams.get("location")).toBe(
      "Baramuri, Bhuli Hirak Road, Near Asarfi Hospital, Jharudih, Dhanbad, Jharkhand – 826013",
    );
  });
});

describe("groom's grandparents", () => {
  it("names Dada Ji & Dadi Ji directly beneath the groom's parents", () => {
    const labels = GROOM_FAMILY.map((entry) => entry.label);
    expect(labels.indexOf("Dada Ji & Dadi Ji")).toBe(1);
    expect(GROOM_FAMILY[1]?.names).toBe("Lt. Shri Jay Narayan Singh & Smt. Sushila Devi");
  });

  it("lists Dada Ji & Dadi Ji in the regards on the last page", () => {
    expect(REGARDS).toContain("Lt. Shri Jay Narayan Singh (Dada Ji)");
    expect(REGARDS).toContain("Smt. Sushila Devi (Dadi Ji)");
  });
});

describe("Hindi edition", () => {
  it("keeps the same events, venues and regards as the English edition", async () => {
    const { WEDDING } = await import("@/lib/wedding");
    expect(WEDDING.hi.events.map((e) => e.medallion)).toEqual(
      WEDDING.en.events.map((e) => e.medallion),
    );
    expect(WEDDING.hi.venues.map((v) => v.mapQuery)).toEqual(
      WEDDING.en.venues.map((v) => v.address),
    );
    expect(WEDDING.hi.regards).toHaveLength(WEDDING.en.regards.length);
    expect(WEDDING.hi.groomFamily).toHaveLength(WEDDING.en.groomFamily.length);
  });
});
