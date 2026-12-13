Events.on(ClientLoadEvent, () => {
    // 1. Strip all bullet trails, lights, and hit/shoot effects
    Vars.content.bullets().each(b => {
        b.trailLength = 0;
        b.trailWidth = 0;
        b.lightRadius = 0;
        b.lightOpacity = 0;
        b.hitEffect = Fx.none;
        b.despawnEffect = Fx.none;
        b.shootEffect = Fx.none;
        b.smokeEffect = Fx.none;
    });

    // 2. Disable unit engine exhausts, trails, and death explosions
    Vars.content.units().each(u => {
        u.engineSize = 0;
        u.trailLength = 0;
        u.lightRadius = 0;
        u.deathExplosionEffect = Fx.none;
        u.fallEffect = Fx.none;
    });

    // 3. Remove factory smoke, drill particles, and block lights
    Vars.content.blocks().each(block => {
        block.emitLight = false;
        block.lightRadius = 0;
        if (block.craftEffect) block.craftEffect = Fx.none;
        if (block.updateEffect) block.updateEffect = Fx.none;
        if (block.consumeEffect) block.consumeEffect = Fx.none;
        if (block.drillEffect) block.drillEffect = Fx.none;
    });

    // 4. Disable particle spam from status effects (burning, wet, shocked, etc.)
    Vars.content.statusEffects().each(s => {
        s.effect = Fx.none;
        s.applyEffect = Fx.none;
    });
});

// 5. Clear weather overlays (rain, sandstorms, spores)
Events.run(Trigger.update, () => {
    if (!Vars.state.isPlaying()) return;

    if (Vars.state.rules.weather.size > 0) {
        Vars.state.rules.weather.clear();
    }
});
