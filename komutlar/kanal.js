const { ChannelType, PermissionsBitField } = require('discord.js');

module.exports = {
    name: 'kanal',
    async execute(message, args) {
        // GÜVENLİK: Sadece senin belirlediğin yetkililer kullanabilsin (ZULUM GUARD tecrübemizden)
        const YETKILI_IDLER = ["1437520217247842324", "1421879248519430164"]; // Buraya kendi ID'lerini yaz
        if (!YETKILI_IDLER.includes(message.author.id)) {
            return message.reply("❌ Bu komutu kullanmaya yetkin yok!");
        }

        const kanalIsmi = args.join('-'); // Boşlukları tire ile birleştirir

        if (!kanalIsmi) {
            return message.reply("⚠️ Lütfen oluşturmak istediğin kanalın ismini yaz! \nÖrn: `+kanal gizli-ifşalar` ");
        }

        try {
            const yeniKanal = await message.guild.channels.create({
                name: kanalIsmi,
                type: ChannelType.GuildText, // Metin kanalı oluşturur
                permissionOverwrites: [
                    {
                        id: message.guild.id,
                        allow: [PermissionsBitField.Flags.ViewChannel], // Herkes görebilsin (İstersen kısıtlayabilirsin)
                    },
                ],
            });

            message.reply(`✅ **#${yeniKanal.name}** kanalı başarıyla oluşturuldu!`);
        } catch (error) {
            console.error(error);
            message.reply("❌ Kanal oluşturulurken bir hata oluştu! Botun `Kanalları Yönet` yetkisi olduğundan emin ol.");
        }
    }
};