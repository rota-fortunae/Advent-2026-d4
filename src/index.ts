import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!, 
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
});

app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID!){
        await say (`Hello, <@${event.user}>. Do you have time for a game?`);
    }
})

// This will match any message that contains 👋
app.message(':wave:', async ({ message, say }) => {
    await say(`i see you're waving at me`);
});

app.message('hi aventurine', async ({ message, say }) => {
    await say(`hello`);
});

    // gambling
app.message('roll die', async ({ message, say }) => {
    var num = Math.floor(Math.random() * 6) + 1
    await say(num.toString());
});

export default { fetch: receiver.fetch };