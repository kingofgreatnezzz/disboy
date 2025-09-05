const TOKEN = "BOT TOKEN HERE"
// Replace this with your Discord notification channel ID
const NOTIFICATION_CHANNEL_ID = "YOUR_CHANNEL_ID_HERE";


// ##################################################
// ############## DONT EDIT BELOW THIS ##############
// ##################################################

const { Client } = require("discord.js-selfbot-v13");
const axios = require("axios");
const client = new Client();

client.once("ready", async () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

client.on("guildMemberAdd", async (member) => {
  const joinedDate = member.joinedAt;
  const formattedDate = `${joinedDate.getDate().toString().padStart(2, "0")}/${(
    joinedDate.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}/${joinedDate.getFullYear()} ${joinedDate
    .getHours()
    .toString()
    .padStart(2, "0")}:${joinedDate.getMinutes().toString().padStart(2, "0")}`;

  const message = `New Member Detection

👤 Username » ${member.user.username}
🆔 ID » ${member.user.id}
⌛️ Joined At » ${formattedDate}
🌍 Server » ${member.guild.name}`;

  try {
    // Send message to your Discord notification channel
    const channel = client.channels.cache.get(NOTIFICATION_CHANNEL_ID);
    if (channel) {
      await channel.send(message);
      console.log(`Notification sent to channel ${NOTIFICATION_CHANNEL_ID}`);
    } else {
      console.error(`Channel with ID ${NOTIFICATION_CHANNEL_ID} not found!`);
    }
  } catch (error) {
    console.error("Error sending notification:", error);
  }
});

client.login(TOKEN);
