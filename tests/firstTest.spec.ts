import { remote } from "webdriverio";
import { androidCaps } from "../config/capabities";
import { test } from "@playwright/test";

test( 'Open Swag Labs', async() =>{

        const driver = await remote({
            path: "/",
            port: 4723,
            capabilities: androidCaps
        });

        // Simple actions 
        console.log("Current Activity:", await driver.getCurrentActivity());
        console.log("Current Package:", await driver.getCurrentPackage());

                
    });