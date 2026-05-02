const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'gonder',
    async execute(message, args) {
        // GÜVENLİK: Sadece senin belirlediğin yetkililer kullanabilsin
        const YETKILI_IDLER = ["1437520217247842324", "1421879248519430164"]; // Buraya kendi ID'lerini tekrar yaz
        if (!YETKILI_IDLER.includes(message.author.id)) {
            return message.reply("❌ Bu komutu kullanmaya yetkin yok!");
        }

        // Kullanım: +gonder <kanal_id> <mesaj_metni>
        const kanalId = args[0];
        const mesajMetni = args.slice(1).join(' ');

        if (!kanalId || !mesajMetni) {
            return message.reply("⚠️ Yanlış kullanım! \nÖrn: `+gonder 123456789 Mesajınız buraya` ");
        }

        const hedefKanal = message.client.channels.cache.get(kanalId);

        if (!hedefKanal) {
            return message.reply("❌ Belirttiğin kanal bulunamadı! Botun o kanalı görme yetkisi olduğundan emin ol.");
        }

        // Eğer mesajda bir medya (foto/video) eki varsa onu da yakala
        const ekler = message.attachments.map(a => a.url);

        try {
            const embed = new EmbedBuilder()
                .setColor(0xff0000)
                .setTitle('🚨 YENİ İFŞA PAYLAŞILDI')
                .setDescription(mesajMetni)
                .setFooter({ text: 'Zulum Guard İfşa Sistemi' })
                .setTimestamp();

            await hedefKanal.send({
                embeds: [embed],
                files: ekler // Komutu yazarken yüklediğin dosyaları kanala iletir
            });

            message.reply(`✅ Mesaj başarıyla <#${kanalId}> kanalına gönderildi!`);
        } catch (error) {
            console.error(error);
            message.reply("❌ Mesaj gönderilirken bir hata oluştu!");
        }
    }
};