import { test, expect } from "@playwright/test";

test("students can explore parameters, save, reload, compare, and export an experiment", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "From soil to shoot." }),
  ).toBeVisible();
  const before = await page.locator(".insight-stat").innerText();
  const weight = page.getByRole("slider", {
    name: "Molecular size",
    exact: false,
  });
  await weight.fill("900");
  await weight.dispatchEvent("input");
  expect(await page.locator(".insight-stat").innerText()).not.toBe(before);
  await page.getByRole("tab", { name: "Soil", exact: true }).click();
  await page.getByRole("slider", { name: "Soil pH", exact: true }).fill("4");
  await page.getByRole("tab", { name: "Plant", exact: true }).click();
  await expect(
    page.getByRole("slider", { name: "Relative suberin abundance" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Save experiment", exact: true })
    .click();
  await page.getByLabel("Experiment name").fill("Low pH observation");
  await page.getByRole("button", { name: "Save to notebook" }).click();
  await page.getByRole("button", { name: /Experiment notebook/ }).click();
  await expect(
    page.getByRole("heading", { name: "Low pH observation" }),
  ).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: /Experiment notebook/ }).click();
  await page.getByRole("button", { name: "Compare", exact: true }).click();
  await expect(page.locator(".compare-banner")).toContainText(
    "Low pH observation",
  );
  await page.getByRole("button", { name: "Reset all parameters" }).click();
  await expect(page.locator(".compare-banner")).toHaveCount(0);
  await page.getByRole("button", { name: "Nanoparticle", exact: true }).click();
  await page.getByRole("tab", { name: "Contaminant", exact: true }).click();
  await expect(
    page.getByRole("slider", { name: "Particle diameter", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("combobox", { name: "Surface coating" })
    .selectOption("peg");
  await page.getByRole("button", { name: "7d", exact: true }).click();
  await expect(page.locator(".insight-stat")).toContainText("7 days");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export data", exact: true }).click();
  expect((await download).suggestedFilename()).toBe("rhizolab-experiment.csv");
  await page.getByRole("button", { name: /Experiment notebook/ }).click();
  await page.getByRole("button", { name: "Load experiment" }).click();
  await page.getByRole("tab", { name: "Soil", exact: true }).click();
  await expect(
    page.getByRole("slider", { name: "Soil pH", exact: true }),
  ).toHaveValue("4");
});

test("guided scenarios load distinct conditions and the field guide is accessible", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Explore guided scenarios" }).click();
  await page.getByRole("button", { name: /The pH switch/ }).click();
  await expect(page.locator(".scenario-banner")).toContainText(
    "Increase soil pH",
  );
  await expect(
    page.getByRole("combobox", { name: "Functional group" }),
  ).toHaveValue("acid");
  await expect(page.locator(".speciation")).toContainText("9%");
  await page.getByRole("tab", { name: "Soil", exact: true }).click();
  await page.getByRole("slider", { name: "Soil pH", exact: true }).fill("8");
  await page.getByRole("tab", { name: "Contaminant", exact: true }).click();
  await expect(page.locator(".speciation")).toContainText("100%");
  await page.getByRole("button", { name: "Understand the model" }).click();
  await expect(
    page.getByRole("heading", { name: "Inside the teaching model" }),
  ).toBeVisible();
});

test("mobile workspace fits the viewport and navigation works", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("button", { name: "Model & field guide" }).click();
  await expect(
    page.getByRole("heading", { name: "A closer look below." }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
});
