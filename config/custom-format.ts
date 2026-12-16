
export const Formats: import('../sim/dex-formats').FormatList = [
	{
		section: "Absolute Pure Hackmons",
	},
    {
        name: "Absolute Pure Hackmons",
		 desc: `Anything directly hackable onto a set (EVs, IVs, forme, ability, item, and move) and is usable in local battles is allowed.`,
        mod: 'gen9',
		 gameType: 'doubles'
        ruleset: [
            'HP Percentage Mod',
            'Cancel Mod',
            'Team Preview',
            'Max Team Size = 6',
            'Max Move Count = 4',
				'+Past',
				'+NoneExistent'
				'+Unobtainable',
				'!CFZ Clause',
        ],
        banlist: [],
    },
];
