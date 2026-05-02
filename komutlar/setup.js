const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    name: 'setup',
    async execute(message, args) {
        // Sadece Yönetici kullanabilsin
        if (!message.member.permissions.has('Administrator')) return;

        const embed = new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle('📢 İfşa Bildiri Sistemi')
            .setDescription('Aşağıdaki butona tıklayarak ifşa bildirisinde bulunabilirsiniz.\n\n**Süreç Nasıl İşler?**\n1. Butona tıkla ve formu doldur.\n2. Bot sana DM atacak.\n3. DM üzerinden kanıtlarını (foto/video) gönder.');

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('ifsa_form_ac')
                    .setLabel('Bildiri Yap')
                    .setEmoji('📩')
                    .setStyle(ButtonStyle.Danger),
            );

        message.channel.send({ embeds: [embed], components: [row] });
    }
};