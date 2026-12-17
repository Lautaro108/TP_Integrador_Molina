import { expect, test } from "../fixtures/saucedemo.fixture";
import { SauceFooter, SocialNetwork } from "../../pages/saucedemo/SauceFooter";
import { loadSauceDemoLoginScenarios } from "../../utils/saucedemo/loginScenarioProvider";

const validLoginScenario = loadSauceDemoLoginScenarios().find(
  (scenario) => scenario.expectedOutcome === "success",
);

if (!validLoginScenario) {
  throw new Error("No se encontró un escenario de login exitoso.");
}

const socialLinks: { network: SocialNetwork; href: string }[] = [
  { network: "x", href: "https://x.com/saucelabs" },
  { network: "facebook", href: "https://www.facebook.com/saucelabs" },
  { network: "linkedin", href: "https://www.linkedin.com/company/sauce-labs/" },
];

test.describe(
  "SauceDemo - Enlaces sociales",
  { tag: ["@saucedemo", "@social"] },
  () => {
    for (const { network, href } of socialLinks) {
      test(`el enlace de ${network} tiene el destino esperado y abre pestana nueva`, async ({
        page,
        context,
        sauceLoginPage,
      }) => {
        const footer = new SauceFooter(page);

        await test.step("Inicia sesion", async () => {
          await sauceLoginPage.login(
            validLoginScenario.username,
            validLoginScenario.password,
          );
          await sauceLoginPage.waitForInventoryPage();
        });

        await test.step("Verifica destino y apertura en pestana nueva", async () => {
          expect(await footer.getSocialHref(network)).toBe(href);
          expect(await footer.getSocialTarget(network)).toBe("_blank");
        });

        await test.step("Abre la pestana nueva y vuelve a SauceDemo", async () => {
          await context.route(
            /^https:\/\/(www\.)?(twitter|x|facebook|linkedin)\.com\//,
            (route) => route.fulfill({ status: 200, body: "stub" }),
          );

          const [popup] = await Promise.all([
            context.waitForEvent("page"),
            footer.socialLink(network).click(),
          ]);
          await popup.waitForLoadState();
          expect(popup.url()).toBe(href);

          await popup.close();
          await expect(page).toHaveURL(/inventory/);
        });
      });
    }
  },
);