import { beforeEach, describe, expect, it, vi } from "vitest";

const { createRootMock, renderMock, getElementByIdMock, appMock } = vi.hoisted(
  () => ({
    createRootMock: vi.fn(),
    renderMock: vi.fn(),
    getElementByIdMock: vi.fn(),
    appMock: vi.fn(() => null)
  })
);

vi.mock("react-dom/client", () => ({
  createRoot: createRootMock
}));

vi.mock("./App", () => ({
  default: appMock
}));

describe("main entry", () => {
  beforeEach(() => {
    vi.resetModules();
    createRootMock.mockReset();
    renderMock.mockReset();
    getElementByIdMock.mockReset();
    appMock.mockReset();
    appMock.mockImplementation(() => null);

    const rootElement = { id: "root" };
    getElementByIdMock.mockReturnValue(rootElement);
    createRootMock.mockReturnValue({ render: renderMock });

    vi.stubGlobal("document", {
      getElementById: getElementByIdMock
    });
  });

  it("creates a root and renders the app", async () => {
    await import("./main");

    expect(getElementByIdMock).toHaveBeenCalledWith("root");
    expect(createRootMock).toHaveBeenCalledWith({ id: "root" });
    expect(renderMock).toHaveBeenCalledTimes(1);
  });
});
