import { createContext, useContext } from "react";

/** True once the route splash loader has finished and the page is visible. */
export const RouteReadyContext = createContext(true);

export const useRouteReady = () => useContext(RouteReadyContext);
