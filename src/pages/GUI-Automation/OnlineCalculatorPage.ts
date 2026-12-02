import { Page } from "@playwright/test";
import BasePage from "../BasePage/basePage";

export class OnlineCalculatorPage extends BasePage {
  constructor(rootPage: Page) {
    super(rootPage);
  }

  async goTo(
    url = "https://www.online-calculator.com/html5/simple/index.php",
  ) {
    await this.browserPage.goto(url);
  }

  async getCoordinate() {
    const coordinates = await this.browserPage.evaluate(() => {
      const buttons = document.querySelectorAll(`#dom_overlay_container`);
      return Array.from(buttons).map((button) => {
        const rect = button.getBoundingClientRect();
        return {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        };
      });
    });

    console.log("Tọa độ của các nút trên máy tính:", coordinates);
    return coordinates;
  }
}
