import { useLayoutEffect } from "react";
import { useLocation } from "react-router";

export default function ScrollToTop() {
    const { pathname } = useLocation();

    useLayoutEffect(() => {
        const topElement = document.getElementById("scroll-to-top-anchor");
        if (topElement && pathname !== "/") {
            topElement.scrollIntoView({ behavior: "auto" });
        }
    }, [pathname]);

    return null;
}