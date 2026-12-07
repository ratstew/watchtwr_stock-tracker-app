'use client';

import { useEffect, useRef } from "react";

type Props = {
    // Name of the TradingView widget script, e.g. "symbol-info" or "timeline"
    widget: string;
    config: Record<string, unknown>;
    height: number;
};

const TradingViewEmbed = ({ widget, config, height }: Props) => {
    const container = useRef<HTMLDivElement>(null);
    const configJson = JSON.stringify(config);

    useEffect(() => {
        const el = container.current;
        if (!el) return;

        const target = document.createElement("div");
        target.className = "tradingview-widget-container__widget h-full w-full";

        const script = document.createElement("script");
        script.src = `https://s3.tradingview.com/external-embedding/embed-widget-${widget}.js`;
        script.type = "text/javascript";
        script.async = true;
        script.innerHTML = configJson;

        el.append(target, script);
        return () => el.replaceChildren();
    }, [widget, configJson]);

    return (
        <div className="w-full overflow-hidden rounded-lg" style={{ height }}>
            <div className="tradingview-widget-container h-full w-full" ref={container} />
        </div>
    );
};

export default TradingViewEmbed;
