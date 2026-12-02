// Re-export the single page registry used by BasePage.
// (This file used to keep its own copy that was never set, so getPage() returned undefined.)
export { getPage, setPage } from "../pages/BasePage/pageUtil";
