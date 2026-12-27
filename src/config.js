/* =============================================================================
   伊甸园 Eden · 内容配置文件
   -----------------------------------------------------------------------------
   整个网站的文字、成员、领地、公告、礼包清单，全都在这一个文件里改。
   页面结构（组件）不用动，改完保存，dev 会自动刷新。

   常见修改位置一览：
     · 公会名字 / 口号 / 简介 ........ guild
     · 服务器名称 / 版本 / 特色 ..... server
     · 会长、副会长 ................. leaders
     · 联系方式（QQ 群号） ........... contacts      ← 记得换成真实群号
     · 公会公告 ..................... notices       ← 新的加在最前面
     · 公会领地 ..................... territories   ← 有详细注释，照着复制
     · 招新礼包清单 ................. recruit.groups ← 有详细注释
     · 招新要求 / 加入流程 .......... recruit.requirements / recruit.steps
     · 成员名册 ..................... members       ← 有详细注释，照着复制
     · 特邀嘉宾 ..................... guests        ← 和成员分开的名单，D 开头 UID
     · 公会守则 ..................... rules
     · 里程碑 ....................... milestones
     · 加入我们的弹窗文案 ........... join
     · 首页打字机文案 ............... typeWriterStrings
     · 页面顶部横幅图 / 站点背景 .... banners / background / splashImage
   ============================================================================= */

const config = {
	// ================= 站点元数据 =================
	metaData: {
		title: '伊甸园 Eden · 公会主页',
		description: '伊甸园（Eden）公会主页 —— 铃兰花圃 1.21.11，粘液科技，领地、招新与成员一览。',
		keywords: '伊甸园,Eden,公会,我的世界,铃兰花圃,粘液科技',
		icon: '/img/site/logo.jpg'
	},

	// 完整站点地址（极简页页脚会指回这里）
	siteUrl: 'https://eden-guild.top/',

	// 极简模式（纯黑白信息页）地址。
	// 默认是同一个域名下的 /minimal/；如果以后给极简页绑了二级域名，
	// 把它改成 'https://minimal.eden-guild.top/' 即可，侧栏按钮会自动跟着走。
	minimal: {
		url: '/minimal/'
	},

	// ================= 站点图像 =================
	logo: '/img/site/logo.jpg',
	background: '/img/site/bg.jpg',
	splashImage: '/img/site/splash.jpg',
	// 开屏幕布用的图（左右两半各切成上下梯形，像舞台幕布拉开）
	splashDoors: '/img/site/splash-doors-galaxy.jpg',

	// 动态壁纸（原模板的动态壁纸）：不想用就把 enable 改成 false，会退回静态插画背景
	wallpaperVideo: {
		enable: true,
		src: '/img/wallpaper/dynamic/toy-aeroplane.webm',
		poster: '/img/site/bg.jpg'
	},

	// 每个栏目顶部的横幅
	banners: {
		home: '/img/site/home.jpg',
		territory: '/img/site/territory.jpg',
		recruit: '/img/site/recruit.jpg',
		members: '/img/site/members.jpg',
		// 项目申报用的是 public/img/site/banners/ 里的图，剩下的几张留作以后换
		projects: '/img/site/banners/banner-04.jpg',
		elders: '/img/site/banners/banner-03.jpg',
		about: '/img/site/about.jpg',
		competition: '/img/site/banners/banner-05.jpg'
	},

	// ================= 公会基本信息 =================
	guild: {
		name: '伊甸园',
		en: 'EDEN',
		motto: '循此踏入伊甸',
		slogan: '在方块之间，种下一片不会凋谢的花园。',
		intro: '伊甸园是一个以“一起玩、一起建”为宗旨的休闲公会。我们常驻铃兰花圃，主玩建筑，喜欢把机器、建筑和花园都折腾得漂漂亮亮。这里没有强制打卡，也没有内卷，只希望每个愿意留下的人，都能在伊甸找到自己的一块领地。',
		founded: '2026 年秋'
	},

	// 所在服务器（公会主页只作说明，不重点宣传）
	server: {
		name: '铃兰花圃',
		version: '1.21.11',
		feature: '粘液科技'
	},

	// 会长
	leaders: {
		leader: { name: '楉曦', id: 'ruo_xi' }
	},

	// ================= 导航 =================
	nav: [
		{ key: 'home', label: '公会首页', icon: 'mdi-home-variant-outline' },
		{ key: 'territory', label: '公会领地', icon: 'mdi-map-marker-radius-outline' },
		{ key: 'recruit', label: '招新福利', icon: 'mdi-gift-outline' },
		{ key: 'members', label: '成员名册', icon: 'mdi-account-group-outline' },
		{ key: 'projects', label: '项目申报', icon: 'mdi-clipboard-list-outline' },
		{ key: 'elders', label: '长老院', icon: 'mdi-account-star-outline' },
		{ key: 'about', label: '关于与规则', icon: 'mdi-book-open-variant' },
		// 活动结束后删掉下面这一行，比赛页面入口就会消失
		{ key: 'competition', label: '比赛报名', icon: 'mdi-sword-cross' }
	],

	// 各栏目横幅下的副标题
	pageInfo: {
		home: '在方块之间，种下一片永不凋谢的花园',
		territory: '领地与机器一览 · 点击指令即可复制传送',
		recruit: '伊甸园初遇礼 · 满足要求即可申请',
		members: '最好的宝子们',
		projects: '想盖点什么、想造台机器，先在这儿报一笔',
		elders: '垂帘听政 · 四位长老 · 选举任命',
		about: '公会简介、守则，还有我们一起走过的路',
		competition: '全程 4 人混战 · 胜者晋级 · 败者组再战 · BO3 冠军战'
	},

	// ================= 联系方式 =================
	// TODO 换群号就改这里的 value
	contacts: [
		{ icon: 'mdi-qqchat', label: 'QQ 群', value: '315931400', link: '' },
		{ icon: 'mdi-clipboard-text-outline', label: '入会问卷', value: '见招新页', link: '' },
		{ icon: 'mdi-server-network', label: '所在服务器', value: '铃兰花圃', link: '' }
	],

	// ================= 公会公告（新的放最前面） =================
	// 想加公告：复制一整行 { date, tag, title, text }，插到数组第一行（首页会按顺序显示）
	notices: [
		{ date: '2026-11-07', tag: '赛事', title: '伊甸园首届有限制格斗大赛报名开启', text: '全程 4 人混战，最后存活者晋级；败者组再战，最终冠军战 BO3。报名方式和完整规则见「比赛报名」页面。' },
		{ date: '2026-11-01', tag: '站点', title: '伊甸园公会主页上线', text: '领地一览、招新福利、成员名册都可以在这里查到了，有问题欢迎在群里反馈。' },
		{ date: '2026-10-28', tag: '招新', title: '公会持续招新中', text: '欢迎喜欢建筑、粘液科技或者只是想找人一起玩的朋友，新人进会可领取“伊甸园初遇礼”。' },
		{ date: '2026-10-20', tag: '领地', title: '领地整理完成', text: '公会资源与公益资源领地已重新登记，使用前请先看一遍领地说明，用完记得关机。' }
	],

	// ================= 公会领地 =================
	// ★★★ 以后加领地就看这里 ★★★
	// 在对应分组下面复制一整行 { ... }，改掉字段即可（行尾逗号别忘了）：
	//   type:      'building' 公会建筑 / 'private' 公会资源 / 'public' 公益资源
	//   cmd:       领地名字，页面会自动拼接成 /ps 指令
	//   desc:      一句话介绍，显示在名字下面
	//   products:  产物，用中文顿号「、」隔开；没有产物就写 ''
	//   owner:     领地主人的游戏 ID；公益资源（人人可用）可以写 ''
	// 复制这行改改就能用：
	// { type: 'private', cmd: 'XXX刷石机', desc: '刷石机', products: '圆石', owner: 'guoguo' },
	territories: [
		// ---- 公会建筑 ----
		{ type: 'building', cmd: '伊甸园Eden', desc: '伊甸园公会主城', products: '', owner: 'ruo_xi' },
		{ type: 'building', cmd: '伊甸园Eden.基金', desc: '公会金库', products: '', owner: 'ruo_xi' },
		{ type: 'building', cmd: '伊甸梦想号', desc: '伊甸园梦想号大帆船，驶向未来和远方。', products: '', owner: 'BiliBili' },
		{ type: 'building', cmd: '伊甸听潮阁', desc: '就是一个小阁楼。', products: '', owner: 'BiliBili' },
		{ type: 'building', cmd: '伊甸大商场', desc: '伊甸园商场，主要销售低价建材。', products: '', owner: 'Galikfg' },

		// ---- 公会资源 ----
		{ type: 'private', cmd: 'Eden沼泽刷怪塔', desc: '沼泽刷怪塔', products: '红石粉、腐肉、骨头、萤石粉、线、黏液球、箭、蜘蛛眼、糖', owner: 'nan_chan' },
		{ type: 'private', cmd: '蜜蜂', desc: '蜜脾农场', products: '蜜脾、蜂蜜瓶', owner: 'njl_141012CZ' },
		{ type: 'private', cmd: 'Eden树苗', desc: '菌类农场', products: '诡异菌柄、绯红菌柄', owner: 'nan_chan' },
		{ type: 'private', cmd: 'Eden工业区', desc: '64 核黑金刚熔炉组、粘液刷铁机', products: '烧炼产物（铁锭、金锭、石头等）、铁锭', owner: 'guoguo' },
		{ type: 'private', cmd: 'Eden树场', desc: '粘液树场', products: '木炭、煤炭、碳', owner: 'guoguo' },
		{ type: 'private', cmd: 'player的刷铁机', desc: '生电刷铁机', products: '铁锭、基础电路板', owner: 'GamePlayer1' },
		{ type: 'private', cmd: 'dl/gl', desc: '凋零骷髅塔（双维度）', products: '骨块、煤炭块、凋零骷髅头', owner: 'XIAOXINLI', cmds: [{ label: '产物', cmd: 'dl' }, { label: '挂机', cmd: 'gl' }] },
		{ type: 'private', cmd: 'yf/tm', desc: '凋零骷髅塔（双维度）', products: '骨块、煤炭块、凋零骷髅头', owner: 'XIAOXINLI', cmds: [{ label: '产物', cmd: 'yf' }, { label: '挂机', cmd: 'tm' }] },
		{ type: 'private', cmd: 'lbs', desc: '袭击塔', products: '红石粉、萤石粉、火药、糖、白色旗帜、蜘蛛眼、鞍、木棍、玻璃瓶', owner: 'XIAOXINLI' },
		{ type: 'private', cmd: 'op', desc: '猪灵交易塔', products: '黑曜石、哭泣黑曜石、黑石、灵魂沙、石英、奇怪的下界粘液、失水恶魂、下界砖等', owner: 'XIAOXINLI' },
		{ type: 'private', cmd: 'qybnc', desc: '潜影贝农场', products: '潜影壳', owner: 'XIAOXINLI' },
		{ type: 'private', cmd: 'sjc', desc: '猪人塔', products: '黑曜石、金块', owner: 'XIAOXINLI' },
		{ type: 'private', cmd: 'Eden刷花机', desc: '染料农场', products: '全16色染料', owner: 'guoguo' },
		{ type: 'private', cmd: 'thx', desc: '双模式凋零玫瑰农场', products: '凋零玫瑰、末影珍珠', owner: 'XIAOXINLI' },

		// ---- 公益资源 ----
		{ type: 'public', cmd: '大天尊.刷怪笼', desc: '刷怪笼农场', products: '皮革、烈焰棒、骨头、线、箭、蜘蛛眼', owner: '' },
		{ type: 'public', cmd: '公益甘蔗机', desc: '甘蔗机', products: '甘蔗', owner: '' },
		{ type: 'public', cmd: 'yt', desc: '守卫者农场', products: '海晶碎片、海晶砂粒、生鳕鱼、河豚', owner: '' },
		{ type: 'public', cmd: 'hsk', desc: '沼泽刷怪塔', products: '红石块、腐肉、骨块、萤石粉、线、黏液块、箭、蜘蛛眼、糖', owner: '' },
		{ type: 'public', cmd: 'qyb', desc: '潜影贝农场', products: '潜影壳', owner: '' }
	],

	territoryTypes: [
		{ key: 'all', label: '全部领地' },
		{ key: 'building', label: '公会建筑' },
		{ key: 'private', label: '公会资源' },
		{ key: 'public', label: '公益资源' }
	],

	// ================= 项目申报 =================
	// 类型决定「确认完成」之后这条项目落到哪儿
	projectTypes: [
		{ key: 'event', label: '活动', note: '只有财政支持，完成后不记录' },
		{ key: 'build', label: '建筑', note: '完成后进入公会领地' },
		{ key: 'tech', label: '科技', note: '完成后进入登记领地' },
		{ key: 'attached', label: '附属', note: '子领地或原项目补足，完成后不记录' }
	],

	projectStatus: [
		{ key: 'plan', label: '计划中' },
		{ key: 'doing', label: '进行中' },
		{ key: 'done', label: '已完成' }
	],

	// ================= 长老院 =================
	// 2026-12-27 起取消部门与副会长制度，改为「垂帘听政 + 长老」。
	// 垂帘听政固定由楉夕（ruo_xiao_xi）担任，不参与轮换。
	// 四位长老由成员选举 / 管理员任命，当前任职存在 KV 的 eden:elders；
	// 只有 auth.memberAdmins 里的账号（默认 guoguo / ruo_xi）能在「长老院」页面任免。
	elders: {
		title: '长老院',
		subtitle: '垂帘听政 · 长老',
		intro: '为适应公会日益发展的需求，取消部门制度，公会日常事务由长老分工协理，重大事项提交长老院商议。',
		note: '长老职位直接任命；任期一月，任命时可标记为代理长老。',
		regent: {
			id: 'ruo_xiao_xi',
			name: '楉夕',
			title: '垂帘听政',
			duty: '常设席位，不参与轮换。负责监督长老院议事、重大事项最终裁定。'
		},
		seats: [
			{ key: 'elder-1', name: '长老 · 青龙', duty: '待定', tint: '#7a66d6' },
			{ key: 'elder-2', name: '长老 · 白虎', duty: '待定', tint: '#6fd0bd' },
			{ key: 'elder-3', name: '长老 · 朱雀', duty: '待定', tint: '#f2c46a' },
			{ key: 'elder-4', name: '长老 · 玄武', duty: '待定', tint: '#86c3ff' }
		]
	},

	// ================= 招新 =================
	recruit: {
		title: '伊甸园初遇礼',
		subtitle: '全套神装 · 海量资源 · 开荒无忧',
		image: '/img/site/gifts.png',
		intro: '正式成员可领一份初遇礼，清单随版本可能有略微调整。',

		// ★★★ 以后加礼包物品就看这里 ★★★
		// 在对应 groups 的 items 里复制一行 { ... } 改字段：
		//   有附魔列表的：{ name: '物品名', qty: '× 1', enchants: ['附魔1', '附魔2'], gold: ['要标成金色的附魔'] }
		//   附魔书的写法：{ name: '保护5', qty: '× 4', desc: '一句话说明', gold: ['保护5'] }
		// 想加一个新分组？复制整个 { title, note, items:[...] } 块，放在下面即可。
		groups: [
			{
				title: '满配附魔防具',
				note: '全保护词条拉满',
				items: [
					{ name: '下界合金头盔', qty: '× 1', enchants: ['保护5', '耐久5', '经验修补', '保护4', '弹射物保护4', '火焰保护4', '爆炸保护4', '荆棘3', '水下呼吸3', '水下速掘'], gold: ['保护5', '耐久5'] },
					{ name: '下界合金胸甲', qty: '× 1', enchants: ['保护5', '耐久5', '经验修补', '保护4', '弹射物保护4', '火焰保护4', '爆炸保护4', '荆棘3'], gold: ['保护5', '耐久5'] },
					{ name: '下界合金护腿', qty: '× 1', enchants: ['保护5', '耐久5', '经验修补', '保护4', '弹射物保护4', '火焰保护4', '爆炸保护4', '荆棘3'], gold: ['保护5', '耐久5'] },
					{ name: '下界合金靴子', qty: '× 1', enchants: ['保护5', '耐久5', '经验修补', '保护4', '弹射物保护4', '火焰保护4', '爆炸保护4', '荆棘3', '摔落缓冲4', '深海探索者3'], gold: ['保护5', '耐久5'] },
					{ name: '电力喷气背包', qty: '× 1', enchants: ['保护5', '耐久5', '经验修补', '保护4', '弹射物保护4', '火焰保护4', '爆炸保护4', '荆棘3'], gold: ['保护5', '耐久5'] },
					{ name: '鞘翅', qty: '× 1', enchants: ['保护5', '耐久5', '经验修补', '保护4', '弹射物保护4', '火焰保护4', '爆炸保护4', '荆棘3'], gold: ['保护5', '耐久5'] }
				]
			},
			{
				title: '武器与工具',
				note: '开荒利器',
				items: [
					{ name: '强化爆破镐（时运）', qty: '× 1', enchants: ['效率5', '耐久3', '经验修补', '时运3'] },
					{ name: '钻石镐（时运）', qty: '× 1', enchants: ['效率5', '耐久3', '经验修补', '时运3'] },
					{ name: '多功能工具', qty: '× 1', enchants: ['效率5', '耐久3', '经验修补'] },
					{ name: '钻石镐（精准）', qty: '× 1', enchants: ['效率5', '耐久3', '经验修补', '精准采集'] },
					{ name: '强化爆破镐（精准）', qty: '× 1', enchants: ['效率5', '耐久3', '经验修补', '精准采集'] },
					{ name: '钻石剑', qty: '× 1', enchants: ['锋利5', '亡灵杀手5', '节肢杀手5', '横扫之刃3', '火焰附加2', '耐久3', '经验修补'] },
					{ name: '三叉戟', qty: '× 1', enchants: ['穿刺5', '耐久3', '经验修补'] },
					{ name: '冰封之弓', qty: '× 1', enchants: ['力量5', '冲击2', '火矢1', '无限', '耐久3', '经验修补'] },
					{ name: '钓鱼竿', qty: '× 1', enchants: ['海之眷顾3', '诱饵3', '耐久3', '经验修补'] }
				]
			},
			{
				title: '附魔书大礼包',
				note: '自由搭配',
				items: [
					{ name: '保护5', qty: '× 4', desc: '顶级防具附魔', gold: ['保护5'] },
					{ name: '耐久5', qty: '× 4', desc: '顶级耐久附魔', gold: ['耐久5'] },
					{ name: '经验修补', qty: '× 4', desc: '装备自动修复' },
					{ name: '连锁砍树', qty: '× 1', desc: '一键砍伐整棵树' },
					{ name: '击退5', qty: '× 1', desc: '超强击退效果' },
					{ name: '忠诚3', qty: '× 1', desc: '三叉戟自动飞回' },
					{ name: '激流3', qty: '× 1', desc: '雨中 / 水中冲刺' },
					{ name: '引雷', qty: '× 1', desc: '雷雨天召唤闪电' },
					{ name: '时运3', qty: '× 1', desc: '增加掉落物上限' },
					{ name: '精准采集', qty: '× 1', desc: '保留原方块形态' }
				]
			}
		],

		requirements: [
			'年满 16 岁',
			'喜欢一起玩，愿意参与公会公共建设',
			'和谐友善',
			'遵守服务器与公会规则，不破坏他人建筑',
			'上线时间自由，不强制发布任务；建筑不会可以学，粘液科技不会也可以教'
		],

		steps: [
			'扫码填写入会问卷（下方二维码）',
			'加入公会 QQ 群 315931400',
			'进服后到主城「伊甸园Eden」报到，登记游戏 ID',
			'找会长「楉曦」领取「伊甸园初遇礼」'
		]
	},

	// ================= 成员 =================
	// ★★★ 以后加成员就看这里 ★★★
	// 复制一整行 { ... } 放在合适的位置，改掉字段即可（行尾逗号别忘了）：
	//   name:  昵称（显示的大字）
	//   id:    游戏 ID（显示在昵称下面）
	//   role:  职位，写 '会长' / '副会长' / '成员'（会长和副会长卡片会自动高亮）
	//   note:  备注，比如负责的建筑或机器；没有就写 ''
	//   color: 头像圆圈的底色，随便换个十六进制颜色即可
	// 复制这行改改就能用：
	// { name: '新成员', id: 'NewPlayer', role: '成员', avatar: '/img/site/avatars/avatar-1.jpg',
	//   uid: 'E12345', joinDate: '2026-01-01', intro: '一句话介绍', quote: 'TA 自己写的一句话', color: '#9d8cd8' },
	// 头像是 public/img/site/avatars/ 下的图片；uid 是 E + 5 位数字，成员之间不要重复。
	members: [
		{
			name: '楉曦', id: 'ruo_xi', role: '会长', color: '#7a66d6',
			avatar: '/img/site/avatars/avatar-1.jpg', uid: 'E47382', joinDate: '2026-09-19',
			intro: '公会的第一块基石。',
			quote: '做个普通却热烈的女孩，收集生活细碎的欢喜，把烦恼丢给晚风，永远做甜甜的自己。'
		},
		{
			name: '果果', id: 'guoguo', role: '成员', color: '#e58fb6',
			avatar: '/img/site/avatars/avatar-2.jpg', uid: 'E19064', joinDate: '2026-10-03',
			intro: '什么都会一点，有问题找他就对了。',
			quote: '伊甸园最帅之人！！'
		},
		{
			name: '姐姐', id: 'GamePlayer1', role: '成员', color: '#f0a868',
			avatar: '/img/site/avatars/avatar-3.jpg', uid: 'E82517', joinDate: '2026-09-26',
			intro: '神仙姐姐是吉祥物。',
			quote: '这个人很懒，什么都没有说...'
		},
		{
			name: '基米', id: 'BiliBili', role: '成员', color: '#63b3c3',
			avatar: '/img/site/avatars/avatar-4.jpg', uid: 'E36049', joinDate: '2026-10-04',
			intro: '常驻夜猫子，最好的哈基米。',
			quote: '这个人很懒，什么都没有说...'
		},
		{
			name: '小奈', id: 'nan_chan', role: '成员', color: '#9d8cd8',
			avatar: '/img/site/avatars/avatar-5.jpg', uid: 'E91628', joinDate: '2026-10-24',
			intro: '沼泽刷怪塔和菌类农场的主人，科技部中坚力量（如果有科技部）。',
			quote: '这个人很懒，什么都没有说...'
		},
		{
			name: '鱼儿', id: 'Gakikfg', role: '成员', color: '#74c0a4',
			avatar: '/img/site/avatars/avatar-6.jpg', uid: 'E27450', joinDate: '2026-10-01',
			intro: '公会建筑师鱼。',
			quote: '我将用最简单、最直白、最不绕弯子的方式告诉你，你看完了。'
		},
		{
			name: 'N', id: 'njl_141012CZ', role: '成员', color: '#c79ad0',
			avatar: '/img/site/avatars/avatar-7.jpg', uid: 'E63185', joinDate: '2026-09-19',
			intro: '蜜脾农场的主人，话不多但活很细。',
			quote: '这个人很懒，什么都没有说...'
		},
		{
			name: '斯怀特', id: 'swight', role: '成员', color: '#8fa4d8',
			avatar: '/img/site/avatars/avatar-8.jpg', uid: 'E50832', joinDate: '2026-10-15',
			intro: '老资历就会欺负人！',
			quote: '这个人很懒，什么都没有说...'
		},
		{
			name: '鱼', id: 'Microsoft', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-9.jpg', uid: 'E47645', joinDate: '2026-10-23',
			intro: '怎么这么多鱼？',
			quote: '这个人很懒，什么都没有说...'
		},
		{
			name: 'slient', id: 'slient', role: '成员', color: '#8e86c9',
			avatar: '/img/site/avatars/avatar-10.jpg', uid: 'E52912', joinDate: '2026-10-31',
			intro: '可爱小萌新',
			quote: '这个人很懒，什么都没有说...'
		},
		{
			name: '坦克', id: 'FranklinRoosevel', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-11.jpg', uid: 'E46322', joinDate: '2026-09-28',
			intro: '只是一个透明人。',
			quote: 'Tiger-Modell, ich kümmere mich darum.'
		},
		{
			name: '帝君', id: 'WUyuuul', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-12.jpg', uid: 'E53602', joinDate: '2026-10-06',
			intro: '于纯净世界漫游，朝采山木，暮筑庭园，相逢即是缘分。',
			quote: '山野为居，岁月从容。'
		},
		{
			name: '楉夕', id: 'ruo_xiao_xi', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-13.jpg', uid: 'E92331', joinDate: '2026-10-04',
			intro: '楉曦的妹妹——还是姐姐？',
			quote: '效率至上，我就是最优解。'
		},
		{
			name: '懒鱼', id: 'lazyfish2010', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-13.jpg', uid: 'E32371', joinDate: '2026-10-15',
			intro: '就是懒鱼。',
			quote: '这个人很懒，什么都没有说...'
		},
		{
			name: 'ff', id: 'ffesyu', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-15.jpg', uid: 'E27652', joinDate: '2026-11-04',
			intro: '很悠闲，成天瞎逛，不知道干啥，有好玩事喊我一个。',
			quote: '最彩笔。'
		},
		{
			name: '小樱花', id: 'Ayaka', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-16.jpg', uid: 'E44682', joinDate: '2026-11-03',
			intro: '一个纠结的人，一个无聊的人，一个单纯喜欢神里绫华和minecraft的人。',
			quote: '王手~神里流霜灭！'
		},
		{
			name: '夏', id: 'AAndor', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-17.jpg', uid: 'E54589', joinDate: '2026-11-05',
			intro: '公会最佳苦力。',
			quote: '小夏会一直盯着你看的。'
		},
		{
			name: '西瓜', id: 'xifo', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-18.jpg', uid: 'E84212', joinDate: '2026-11-04',
			intro: '笨宝。',
			quote: '这个人很懒，什么都没有说...'
		},
		{
			name: '猫猫', id: 'Fur_CenXi', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-19.jpg', uid: 'E77215', joinDate: '2026-11-08',
			intro: '咪是一只白色蓝眼猫猫啦，叫我晨夕，将会在铃兰长时间在线哦~',
			quote: 'Ciallo～(∠・ω< )⌒☆ '
		},
		{
			name: '小橘纸', id: 'Orange_xi', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-20.jpg', uid: 'E65047', joinDate: '2026-11-11',
			intro: '嗯……温柔腼腆的宅一枚…',
			quote: '给岁月以文明，给时光以生命。'
		},
		{
			name: '懒风', id: 'Lazy_Wind', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-21.jpg', uid: 'E23318', joinDate: '2026-11-14',
			intro: '不知道啊，就是很懒。',
			quote: '这个人很懒，还没有个性签名哦~'
		},
		{
			name: '小江南', id: 'Xiao_jiangnan001', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-22.jpg', uid: 'E47315', joinDate: '2026-11-15',
			intro: '不是很喜欢说话（但是你要找我说话我就开始话痨咯！），会一点pvp，生电只懂皮毛qwq',
			quote: '想吃个橡木蛋糕卷…'
		},
		{
			name: '喜多酱', id: 'whisper', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-23.jpg', uid: 'E22981', joinDate: '2026-11-21',
			intro: '我是喜多，不希望被叫郁代',
			quote: '喜多酱天下第一！'
		},
		{
			name: '月月猫', id: 'XiaoYi_ya', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-24.jpg', uid: 'E17623', joinDate: '2026-11-25',
			intro: '一个笨蛋喵',
			quote: '不要迫害猫娘喵~'
		},
		{
			name: '泡泡', id: 'Klerd', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-1.jpg', uid: 'E75211', joinDate: '2026-11-26',
			intro: '略懂一些基础的好学小伙',
			quote: '不是！我全收集怎么又炸了？！！'
		},
		{
			name: '墨璃', id: 'jiangli', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-2.jpg', uid: 'E84619', joinDate: '2026-11-29',
			intro: '略带抽象反应迟钝喜欢发呆',
			quote: '在寂静的紫色海洋里，等待一场不期而遇的浪漫，或者是岁月沉淀的安宁'
		},
		{
			name: '刻园', id: 'keyuanbuwan', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-3.jpg', uid: 'E37643', joinDate: '2026-12-02',
			intro: '愚钝无知而好吃懒做并贪生怕死的闲散成员',
			quote: '我们是对方特别的人'
		},
		{
			name: 'zrz', id: 'ZRzlCCx', role: '成员', color: '#c9b471',
			avatar: '/img/site/avatars/avatar-4.jpg', uid: 'E68361', joinDate: '2026-12-26',
			intro: '一个人',
			quote: '这个人很懒，什么都没有说...'
		}
	],

	// ================= 特邀嘉宾 =================
	// 和成员名册分开的名单，不算公会成员、也不参与注册身份判定。
	// 复制一行 { ... } 就能加一位（行尾逗号别忘了）：
	//   name:  昵称；id: 游戏 ID；guild: 所在公会；title: 职务（没有就写 ''）
	//   uid:   D + 5 位数字（嘉宾统一 D 开头，成员是 E 开头）
	//   color: 头像底色；avatar: 头像图片（放在 public/img/site/avatars/ 下），留空就显示昵称首字
	//   joinDate: 可选，没有公会时名片上显示这个日期
	guests: [
		{
			name: '黄叔', id: 'ny_huang', guild: '南方集团', title: '会长',
			uid: 'D99514', color: '#7f63c9', avatar: '/img/site/avatars/guest-huang.jpg',
			// intro 是可选的，留空名片上就不显示这一行
			intro: ''
		},
		{
			name: '秋墨', id: 'bmcq', guild: '夜航星', title: '副会长',
			uid: 'D27245', color: '#9a7fd8', avatar: '/img/site/avatars/guest-qiumo.jpg',
			intro: ''
		},
		{
			name: '葫芦', id: 'ieeen', guild: '栖潮屿', title: '档案组长',
			uid: 'D11344', color: '#6d86d6', avatar: '/img/site/avatars/guest-hulu.jpg',
			intro: ''
		},
		{
			name: 'kk', id: 'kilven_killer', guild: '牢九门', title: '会长',
			uid: 'D33862', color: '#7d6bc4', avatar: '/img/site/avatars/guest-1.jpg',
			intro: ''
		},
		{
			name: '鲨鱼猪', id: 'ashrk', guild: '', title: '会长',
			uid: 'D86340', color: '#7d6bc4', avatar: '/img/site/avatars/guest-2.jpg',
			intro: ''
		}
	],

	// ================= 规则 =================
	rules: [
		'不破坏、不偷窃他人的建筑与物资，公共设施使用后请归位。',
		'领地内建造或改造前，先和领地主人打声招呼。',
		'不要私自改动他人的机器与红石线路，出问题请找原作者。',
		'公益资源领地人人可用，用完记得关机器、清掉落物。',
		'群内友善交流，拒绝引战、刷屏与无关广告。'
	],

	// ================= 里程碑 =================
	milestones: [
		{ date: '2026.09.17', title: '伊甸园成立', text: '几位常驻铃兰花圃的玩家凑在一起，公会正式挂牌。' },
		{ date: '2026.10.01', title: '主城落成', text: '「伊甸园Eden」主城建成，公会开始有了自己的样子。' },
		{ date: '2026.10.07', title: '工业区投产', text: '粘液科技工业区上线，熔炉组、刷铁机陆续运转。' },
		{ date: '2026.10.26', title: '公会主页上线', text: '领地、招新、成员名册整理成站，欢迎常来看看。' },
		{ date: '2026.12.27', title: '管理结构改革', text: '公会副会长与部门制度取消，采用长老制度，首届四位长老任职。' }
	],

	// ================= 账号 / 登录 =================
	// guildCode：注册「名册里的名字」时需要的口令。
	//   留空 '' = 按规则任何同名注册都直接成为公会成员（方便，但别人也能冒充名册成员）
	//   填一个字符串 = 注册名册成员时必须输入这个口令，普通会员不受影响
	auth: {
		guildCode: '',
		// 只有这些账号能「录入成员」和删掉录入的记录（其他公会成员也看不到这个按钮）。
		// 想换人就在这儿改游戏 ID，前端按钮和服务端接口都跟着它走。
		memberAdmins: ['guoguo', 'ruo_xi']
	},

	// ================= 加入流程（弹窗） =================
	join: {
		title: '加入伊甸园',
		note: '满 16 岁即可申请，不强制上线时间。',
		// 入会问卷二维码（图片放在 public/img/site/join-qr.jpg，换图直接覆盖同名文件）
		form: {
			title: '入会问卷',
			qr: '/img/site/join-qr.jpg',
			note: '扫码填写入会问卷'
		},
		steps: [
			'扫码填写入会问卷（下方二维码）',
			'加入公会 QQ 群 315931400',
			'进服后到主城「/ps 伊甸园Eden」报到',
			'找会长「楉曦」领取初遇礼'
		]
	},

	// ================= 伊甸园首届有限制格斗大赛 =================
	// 活动结束后删除比赛页：
	//   1. 删除本 competition 对象；
	//   2. 删除上方 nav 里的 competition 那一行；
	//   3. 删除 pageInfo.competition、banners.competition，以及 notices 里的赛事公告；
	//   4. 删除 src/components/pages/PageCompetition.vue；
	//   5. 删除 src/app.js 里 PageCompetition 的 import 和 components 注册。
	// 比赛页面的内容都在这里改；日期、报名链接没定就先写「待定」。
	competition: {
		title: '伊甸园首届有限制格斗大赛',
		shortTitle: '格斗大赛',
		status: '报名中',
		date: '待定',
		subtitle: '4 人混战 · 单败晋级 · 败者组挑战 · BO3 冠军战',
		intro: '一场属于伊甸园和朋友们的小型格斗赛。全程 4 人混战，活到最后的人晋级；主赛结束后，所有淘汰选手还有一次从败者组杀回来的机会。',
		announcement: '经伊甸园公会管理组讨论决定，伊甸园首届有限制格斗大赛正式开放报名。本届比赛采用全程 4 人混战制：每轮随机分组，最后存活者晋级；主赛结束后，所有淘汰选手进入败者组再战，败者组冠军将挑战主赛冠军，争夺最终冠军。比赛以友谊、公平和参与为先，欢迎公会内外玩家报名。具体比赛时间、报名截止时间和装备限制以官网和铃兰官方群公告为准。',
		tags: ['4 人混战', '单败晋级', '败者组再战', 'BO3 冠军战'],
		highlights: [
			{ value: '4 人混战', label: '最后存活者晋级' },
			{ value: '1000w预算', label: '奖励丰厚' },
			{ value: '装备统一发放', label: '保证公平公正' },
			{ value: '伊甸园公会', label: '主持举办' }
		],
		signup: {
			deadline: '待定',
			qq: '2176483818',
			contact: '果果 QQ',
			// 有腾讯文档 / 问卷 / 报名表链接就填这里；留空则引导联系果果报名
			formUrl: '',
			formText: '打开报名表',
			priority: '伊甸园公会成员优先报名',
			note: '本届比赛优先接受伊甸园公会成员报名。请联系果果（QQ：2176483818），或关注伊甸园官网更新以及铃兰 QQ 群聊。',
			steps: [
				'联系果果（QQ：2176483818）报名，备注「格斗大赛报名」',
				'提交游戏 ID、QQ 和可参赛时段',
				'关注伊甸园官网和铃兰官方 QQ 群公告',
				'赛前 10 分钟签到，迟到按弃权处理'
			],
			template: '游戏 ID：\nQQ：\n可参赛时段：\n是否已阅读规则：'
		},
		rewards: [
			{ title: '决战胜者', value: '坚守光环 II 附魔书', note: '最终冠军战的胜者', icon: 'mdi-crown', grand: true },
			{ title: '主赛冠军', value: '200 万金币', note: '即胜者组冠军，主赛最后一轮存活者', icon: 'mdi-trophy-variant' },
			{ title: '主赛亚军', value: '100 万金币', note: '主赛最后一轮最后一个被淘汰者', icon: 'mdi-medal' },
			{ title: '主赛季军', value: '60 万金币', note: '主赛最后一轮倒数第二个被淘汰者', icon: 'mdi-medal-outline' },
			{ title: '败者组冠军', value: '80 万金币', note: '败者组最终胜者，获得挑战主赛冠军的资格', icon: 'mdi-sword-cross' },
			{ title: '参与奖', value: '5 万金币', note: '至少上场完成一局，报名未到场不发', icon: 'mdi-account-heart' },
			{ title: '成就奖', value: '隐藏奖励', note: '达成隐藏条件即得，可与其他奖励叠加', icon: 'mdi-star-four-points' }
		],
		flow: [
			{ step: '01', title: '主赛 · 4 人混战', text: '每轮 4 人一组，最后存活者晋级；逐轮重新抽签，直到决出主赛冠军。', tag: 'MAIN EVENT', icon: 'mdi-sword-cross' },
			{ step: '02', title: '败者组 · 再战一次', text: '所有被淘汰选手分批打 4 人混战，每批胜者成为挑战者；挑战者再打一场，胜者为败者组冠军。', tag: 'LOSERS', icon: 'mdi-recycle-variant' },
			{ step: '03', title: '最终冠军战 · BO3', text: '败者组冠军挑战主赛冠军；主赛冠军 1:0 开局，败者组冠军需连赢 2 局。', tag: 'GRAND FINAL', icon: 'mdi-crown' }
		],
		mainRules: [
			'主赛全程采用 4 人混战。',
			'每轮按 4 人一组随机抽签；不足 4 人按实际人数开打，只剩 1 人时自动晋级，记为一次轮空。',
			'每组最后存活者晋级，其余选手全部进入败者组。',
			'晋级选手重新随机抽签，进入下一轮。'
		],
		loserRules: [
			'参赛者：主赛全部被淘汰选手。',
			'第一阶段：按人数分批打 4 人混战，每批最后存活者为挑战者。',
			'第二阶段：所有挑战者打 1 场混战，最后存活者为败者组冠军。',
			'如果只有 1 名挑战者，该选手自动成为败者组冠军。',
			'混战判定同主赛：无复活、不设时间限制、以最后存活者为胜。'
		],
		finalRules: [
			'败者组冠军 vs 主赛冠军，BO3。',
			'主赛冠军默认 1:0 开局。',
			'败者组冠军需连赢 2 局；主赛冠军再赢 1 局即夺冠。'
		],
		equipment: [
			'装备与道具：待定，赛前由裁判组公布。',
			'本届为「有限制格斗」，会统一限制附魔、消耗品和特殊道具；具体清单在报名截止后公布。',
			'禁止自带超出限制的装备；赛前统一检查，违规按判罚规则处理。'
		],
		generalRules: [
			'禁止外挂、宏、透视、自动瞄准、卡 bug、刷物品、恶意掉线、代打、串通放水和辱骂裁判。',
			'观战禁止报点、发坐标、语音干扰；违者加入伊甸园黑名单并终身禁赛。',
			'申诉：赛后 10 分钟内提交截图或录像，裁判组终裁。',
			'违反规则者取消奖励并终身禁赛。',
			'报名参赛即视为已阅读并同意本届比赛规则。'
		],
		achievements: [
			{ name: '只打高端局', text: '第一轮被淘汰，但最终成为败者组冠军。', icon: 'mdi-arrow-up-bold-circle-outline' },
			{ name: '直抵群星', text: '以败者组冠军的身份成为最终决赛冠军。', icon: 'mdi-star-shooting' },
			{ name: '运气也是实力的一部分', text: '因人数不足形成单人组而自动晋级。', icon: 'mdi-dice-5-outline' },
			{ name: '一条命通关', text: '从第一轮至主赛冠军全程未死亡。', icon: 'mdi-heart-pulse' },
			{ name: '首战即决战', text: '第一轮混战开局 30 秒内完成击杀。', icon: 'mdi-timer-outline' },
			{ name: '绝地反击', text: '使用所有道具，并最终赢下该局。', icon: 'mdi-heart-broken' },
			{ name: '沉默的杀手', text: '主赛阶段未使用任何道具，仍进入主赛前三。', icon: 'mdi-shield-off-outline' },
			{ name: '战神', text: '本届比赛中造成获得击杀数量。', icon: 'mdi-sword' },
			{ name: '铁壁', text: '单局混战中连续击杀三人。', icon: 'mdi-shield-star-outline' }
		],
		faq: [
			{ q: '怎么报名？', a: '本届比赛优先接受伊甸园公会成员报名。报名请联系果果（QQ：2176483818），或关注伊甸园官网更新以及铃兰官方 QQ 群消息。' },
			{ q: '比赛时间是什么时候？', a: '比赛时间、报名截止时间目前待定，确定后会第一时间在官网和铃兰官方群公告更新。' },
			{ q: '可以自带装备吗？', a: '本届为有限制格斗，装备与道具清单待定。赛前会公布统一限制，并进行赛前检查。' },
			{ q: '死了可以复活吗？', a: '不可以。死亡即淘汰并进入观战席，等待败者组或比赛结束。' },
			{ q: '人数不足 4 人怎么办？', a: '按实际人数开打；如果只剩 1 人，自动晋级并记为一次轮空。' },
			{ q: '主赛冠军为什么 1:0 开局？', a: '主赛冠军从主赛一路晋级，决赛中先记 1 局优势；败者组冠军需要连赢 2 局才能夺冠。' },
			{ q: '可以观战吗？', a: '可以。被淘汰选手进入观战席，但禁止报点、发坐标或语音干扰。' }
		]
	},

	// ================= 音乐（侧栏播放器） =================
	// 走 Meting 接口取网易云歌单。默认取「伊甸微光」里 GuoGuo 的歌（两首）。
	// 想换歌：改 keyword（搜索词）或 artist（作者过滤），limit 是保留几首。
	music: {
		enable: false,
		//点开屏进入时会立刻起播；如果被浏览器拦截，会在下一次点击/按键时自动补播。
		autoplay: true,
		api: 'https://api.i-meto.com/meting/api',
		server: 'netease',
		keyword: '伊甸微光',
		artist: 'GuoGuo',
		limit: 2
	},

	// 首页打字机文案（多写几句，慢慢轮播）
	typeWriterStrings: [
		'在方块之间，种下一片不会凋谢的花园。',
		'机器会坏，花园会开，人会一直在。',
		'循此踏入伊甸，从此不问归途。',
		'我们不是最强的公会，只是想一起把日子过成喜欢的样子。',
		'这里是家。',
		'矿物可以再挖，房子可以再盖，人走了就真的走了，所以请留下来。',
		'铃兰的春天很长，长到足够把一座城慢慢盖完。',
		'我才不是彩蛋。',
		'今天也要有个好心情。',
		'有人负责红石，有人负责花，有人喜欢你。',
		'愿你在伊甸，找到一块属于自己的地，和一盏等你回家的灯。'
	],

	statement: ['伊甸园 Eden · 铃兰花圃 1.21.11', 'Copyright © 2026 Eden Guild']
}

export default config
