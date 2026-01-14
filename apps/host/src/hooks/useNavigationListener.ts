import { eventBus } from "@next-module-federation/app-events";
import { useEffect } from "react";
import { useNavigate } from "react-router";

export const useNavigationListener = () => {
  const navigate = useNavigate();

  console.log("useNavigationListener");

  useEffect(() => {
    eventBus.on("navigate", ({ to, replace }) => {
      console.log("Navigating to:", to);
      navigate(to, { replace });
    });

    eventBus.on("back", () => navigate(-1));

    return () => {
      eventBus.off("navigate");
      eventBus.off("back");
    };
  }, [eventBus]);

  return null;
};
