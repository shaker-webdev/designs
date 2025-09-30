import { StyleProvider } from "@ant-design/cssinjs";
import { App, ConfigProvider } from "antd";
import React, { useContext, useLayoutEffect } from "react";
import AppComponent from "./App";
import ReactDOM from "react-dom/client";
import "./index.css";

const Root: React.FC = () => {
  const { locale } = useContext(ConfigProvider.ConfigContext);

  useLayoutEffect(() => {
    ConfigProvider.config({
      holderRender: (children) => (
        <StyleProvider hashPriority="high">
          <ConfigProvider
            prefixCls="static"
            iconPrefixCls="icon"
            componentSize="middle"
            locale={locale}
            // theme={theme}
          >
            <App message={{ maxCount: 1 }} notification={{ maxCount: 1 }}>
              {children}
            </App>
          </ConfigProvider>
        </StyleProvider>
      ),
    });
  }, [locale]);

  return (
    <ConfigProvider componentSize="middle">
      <AppComponent />
    </ConfigProvider>
  );
};

ReactDOM.createRoot(document.getElementById("root")!).render(<Root />);
