# 快递报价试算 · Parcel Break-even

[打开免登录计算器](https://sen2450yang.github.io/parcel-break-even/)　·　[Python 命令行](skills/parcel-break-even/scripts/compare.py)　·　[可选 Agent Skill](skills/parcel-break-even/SKILL.md)

每票省 6 毛，一个月却多付 76 元。这是默认虚构样例。

- 120 票，A 每票 4.20 元，固定费 20 元，共 524 元。
- B 每票 3.60 元，按票只有 432 元，月保底 600 元，要补差 168 元。
- 改成 139 票，A 为 603.80 元，B 仍是 600 元。B 从这一票开始更低。

## 可能不止一个转折点

点“两次反转”。A 每票 2 元，另收 100 元固定费，B 每票 3 元，月保底 200 元。第 50 票和 100 票两次持平。中间 B 更便宜，前面和后面 A 更便宜。网页算完 1 到 50,000 票的每一个整数值，并把相邻的相同结论合并显示。

计算规则为 max(单价 × 票数，月保底) ＋ 额外固定费。所有金额按分计算。同一方案中的每个包裹按同一价格计。该计算器没有实时运价、区域价和重量档。请先确认合同确实适用此规则。

## 怎样使用

打开网页后改七个数字即可。“保存离线版”会保存带原始示例的 HTML，不带用户填写的报价。整个页面不调用第三方接口、日志服务或在线模型。直接下载仓库里的 `index.html` 也可离线使用。编辑本仓库前端后用 Python 3.10+ 运行 `python -B -X utf8 build.py` 重新生成页面。

命令行只需 Python 3.10+ 标准库，参数依次是件数、A 的单价/保底/固定费、B 的单价/保底/固定费。

```sh
python -B -X utf8 skills/parcel-break-even/scripts/compare.py 120 4.2 0 20 3.6 600 0
```

输出以分为单位。A 为 52400，B 为 60000。可按需使用仓库内同名技能目录，不必授权任何第三方账户。

## 多地区和多种箱规

同一工作室的[桌面离线工具](https://zhuankuai.com/o/bread/uJdtFDPH0)按发货记录处理分区价、首续重、体积重和月保底，适合每月重算、导出 Excel、按原行找差异。收费工具独立交付，此处的计算器可以单独免费使用。

**English** · Compare two flat-rate parcel plans, including spending floors and fixed recurring fees. See every volume interval where the preferred quote changes, including ties. No data upload.

© LedgerLensLab. 由工作室使用 OpenAI Codex 辅助设计与验证。允许个人及工作小组在本机免费使用并分享仓库链接。请勿将本工具重新打包出售。
