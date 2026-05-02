require('dotenv').config();
const { 
    Client, 
    GatewayIntentBits, 
    Collection, 
    Partials, 
    ModalBuilder, 
    TextInputBuilder, 
    TextInputStyle, 
    ActionRowBuilder 
} = require('discord.js');
const fs = require('fs');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages // DM'leri yakalamak için şart
    ],
    partials: [
        Partials.Channel, // DM kanalını algılamak için
        Partials.Message  // DM mesajlarını okumak için
    ]
});

// AYARLAR
const prefix = "+";
const YETKILI_IDLER = ["1421879248519430164", "1437520217247842324"]; // Buraya 18 haneli ID'leri yaz

client.commands = new Collection();

// Komut Yükleyici
const commandFiles = fs.readdirSync('./komutlar').filter(file => file.endsWith('.js'));
for (const file of commandFiles) {
    const command = require(`./komutlar/${file}`);
    client.commands.set(command.name, command);
}

client.once('ready', () => {
    console.log(`✅ Bot Railway üzerinde aktif: ${client.user.tag}`);
});

// Mesaj ve Komut Kontrolü
client.on('messageCreate', async message => {
    if (message.author.bot) return;

    // SUNUCU İÇİ KOMUTLAR
    if (message.guild && message.content.startsWith(prefix)) {
        const args = message.content.slice(prefix.length).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();
        const command = client.commands.get(commandName);
        if (command) {
            try {
                await command.execute(message, args);
            } catch (err) {
                console.error(err);
            }
        }
    }

    // DM'DEN GELEN MEDYALARI YETKİLİYE İLETME
    if (!message.guild) {
        YETKILI_IDLER.forEach(async (id) => {
            try {
                const yetkili = await client.users.fetch(id);
                const ekler = message.attachments.map(a => a.url);
                
                let ileti = `📩 **${message.author.tag}** (${message.author.id}) bir mesaj gönderdi:\n${message.content || "*(Metin yok, sadece medya)*"}`;
                
                await yetkili.send({
                    content: ileti,
                    files: ekler
                });
            } catch (err) {
                console.error(`Yetkiliye (${id}) DM iletilemedi.`);
            }
        });
        await message.reply("✅ Gönderdiğin bilgiler ve medyalar yetkililere iletildi.");
    }
});

// BUTON VE MODAL ETKİLEŞİMLERİ
client.on('interactionCreate', async interaction => {
    if (interaction.isButton() && interaction.customId === 'ifsa_form_ac') {
        const modal = new ModalBuilder()
            .setCustomId('ifsa_modal')
            .setTitle('İfşa Bildiri Formu');

        const kanalInput = new TextInputBuilder()
            .setCustomId('ifsa_kanal_ad')
            .setLabel("Kanal Adı")
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        const bilgiInput = new TextInputBuilder()
            .setCustomId('ifsa_bilgi')
            .setLabel("Bilgiler")
            .setStyle(TextInputStyle.Paragraph)
            .setRequired(true);

        modal.addComponents(
            new ActionRowBuilder().addComponents(kanalInput),
            new ActionRowBuilder().addComponents(bilgiInput)
        );
        await interaction.showModal(modal);
    }

    if (interaction.isModalSubmit() && interaction.customId === 'ifsa_modal') {
        const kanalAd = interaction.fields.getTextInputValue('ifsa_kanal_ad');
        const bilgi = interaction.fields.getTextInputValue('ifsa_bilgi');

        try {
            await interaction.user.send(`✅ Formun alındı! Şimdi buraya **fotoğraf veya video** atabilirsin.`);
            await interaction.reply({ content: "✅ DM kutunu kontrol et!", ephemeral: true });

            YETKILI_IDLER.forEach(async (id) => {
                const yetkili = await client.users.fetch(id);
                yetkili.send(`📢 **Yeni Başvuru!**\n**Kullanıcı:** ${interaction.user.tag}\n**Kanal:** ${kanalAd}\n**Bilgi:** ${bilgi}`);
            });
        } catch (e) {
            await interaction.reply({ content: "❌ DM kutun kapalı!", ephemeral: true });
        }
    }
});

client.login(process.env.TOKEN);