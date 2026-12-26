/**
 * 本应用关联 1 个多维表格（Base），共 17 张数据表。
 *
 * ### learning-resource-multable（17 张表）
 * SQL schema：`SCxbbfHMracYqWsHrdkcOXYWnJc`
 *
 * | 数据表名（tableName） | SQL 表名（apiID） | 字段名（fieldName） |
 * | --- | --- | --- |
 * | `电子书籍` | `tbl1dWwywKLKVopp` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `设计剪辑` | `tbl1eGs2JvBQj3gw` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `幼儿启蒙` | `tbl1pkVdljVKJOFu` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `职业技能` | `tbl2t2SSL3F4WT2h` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `纪录片百科` | `tbl39G3Eti9boEwn` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `抓取记录` | `tbl3EGCggxnMUpzW` | `id`、`来源版块`、`资源链接`、`已抓取最新发帖时间（UTC+8）`、`最新话题页面`、`记录更新时间（UTC+8）`、`增量抓取说明` |
 * | `中小学` | `tbl3wX27rTjP86pj` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `艺术音乐` | `tbl4RVlNHfQ1PItH` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `考研` | `tbl5Ff0F1stkLU63` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `外语学习` | `tbl5bslVpf7C8sbx` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `健康心理` | `tbl5wOAwfOasP6ER` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `商业财经` | `tbl6GNdvAznZp9pf` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `其他学习教育` | `tbl6LXbCi5bNsNM0` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `分类总览` | `tbl6aD4hkfDqFoh9` | `id`、`资源类型`、`资源数量`、`夸克网盘`、`百度网盘`、`占比` |
 * | `考试考证` | `tbl6xsdi7JYwVaQf` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `考公考编` | `tblTY5LnJbyvpRqp` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 * | `IT编程` | `tblltTbETIxpIVC1` | `id`、`序号`、`资源标题`、`网盘平台`、`资源类型`、`分享链接`、`提取码`、`来源站点`、`来源页面`、`收录日期`、`来源版块`、`发帖时间` |
 *
 * ### SQL 用法
 * 用 `"schema"."apiID"` 引用表，用 `"fieldName"` 引用列。
 *
 * ```sql
 * -- learning-resource-multable / 电子书籍
 * SELECT "序号" FROM "SCxbbfHMracYqWsHrdkcOXYWnJc"."tbl1dWwywKLKVopp" LIMIT 1;
 * ```
 */
/* eslint-disable */
/** auto generated, do not edit */
import { sql } from 'drizzle-orm';
import { pgSchema, text } from 'drizzle-orm/pg-core';

// BaseDB（多维表格）schema：记录 ID 由 Base 生成；只读字段、关联字段见字段上方注释

// learning-resource-multable
export const scxbbfhmracyqwshrdkcoxywnjc = pgSchema("SCxbbfHMracYqWsHrdkcOXYWnJc");

// Base 表名：电子书籍
export const scxbbfhmracyqwshrdkcoxywnjcDiZiShuJi = scxbbfhmracyqwshrdkcoxywnjc.table("tbl1dWwywKLKVopp", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：设计剪辑
export const scxbbfhmracyqwshrdkcoxywnjcSheJiJianJi = scxbbfhmracyqwshrdkcoxywnjc.table("tbl1eGs2JvBQj3gw", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：幼儿启蒙
export const scxbbfhmracyqwshrdkcoxywnjcYouErQiMeng = scxbbfhmracyqwshrdkcoxywnjc.table("tbl1pkVdljVKJOFu", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：职业技能
export const scxbbfhmracyqwshrdkcoxywnjcZhiYeJiNeng = scxbbfhmracyqwshrdkcoxywnjc.table("tbl2t2SSL3F4WT2h", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：纪录片百科
export const scxbbfhmracyqwshrdkcoxywnjcJiLuPianBaiKe = scxbbfhmracyqwshrdkcoxywnjc.table("tbl39G3Eti9boEwn", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：抓取记录
export const scxbbfhmracyqwshrdkcoxywnjcZhuaQuJiLu = scxbbfhmracyqwshrdkcoxywnjc.table("tbl3EGCggxnMUpzW", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLianJie: text("资源链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  yiZhuaQuZuiXinFaTieShiJianUTC8: text("已抓取最新发帖时间（UTC+8）"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  zuiXinHuaTiYeMian: text("最新话题页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  jiLuGengXinShiJianUTC8: text("记录更新时间（UTC+8）"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  zengLiangZhuaQuShuoMing: text("增量抓取说明"),
});

// Base 表名：中小学
export const scxbbfhmracyqwshrdkcoxywnjcZhongXiaoXue = scxbbfhmracyqwshrdkcoxywnjc.table("tbl3wX27rTjP86pj", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：艺术音乐
export const scxbbfhmracyqwshrdkcoxywnjcYiShuYinLao = scxbbfhmracyqwshrdkcoxywnjc.table("tbl4RVlNHfQ1PItH", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：考研
export const scxbbfhmracyqwshrdkcoxywnjcKaoYan = scxbbfhmracyqwshrdkcoxywnjc.table("tbl5Ff0F1stkLU63", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：外语学习
export const scxbbfhmracyqwshrdkcoxywnjcWaiYuXueXi = scxbbfhmracyqwshrdkcoxywnjc.table("tbl5bslVpf7C8sbx", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：健康心理
export const scxbbfhmracyqwshrdkcoxywnjcJianKangXinLi = scxbbfhmracyqwshrdkcoxywnjc.table("tbl5wOAwfOasP6ER", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：商业财经
export const scxbbfhmracyqwshrdkcoxywnjcShangYeCaiJing = scxbbfhmracyqwshrdkcoxywnjc.table("tbl6GNdvAznZp9pf", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：其他学习教育
export const scxbbfhmracyqwshrdkcoxywnjcQiTaXueXiJiaoYu = scxbbfhmracyqwshrdkcoxywnjc.table("tbl6LXbCi5bNsNM0", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：分类总览
export const scxbbfhmracyqwshrdkcoxywnjcFenLeiZongLan = scxbbfhmracyqwshrdkcoxywnjc.table("tbl6aD4hkfDqFoh9", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanShuLiang: text("资源数量"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  kuaKeWangPan: text("夸克网盘"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  baiDuWangPan: text("百度网盘"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  zhanBi: text("占比"),
});

// Base 表名：考试考证
export const scxbbfhmracyqwshrdkcoxywnjcKaoShiKaoZheng = scxbbfhmracyqwshrdkcoxywnjc.table("tbl6xsdi7JYwVaQf", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：考公考编
export const scxbbfhmracyqwshrdkcoxywnjcKaoGongKaoBian = scxbbfhmracyqwshrdkcoxywnjc.table("tblTY5LnJbyvpRqp", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// Base 表名：IT编程
export const scxbbfhmracyqwshrdkcoxywnjcITBianCheng = scxbbfhmracyqwshrdkcoxywnjc.table("tblltTbETIxpIVC1", {
  // 字段类型：记录 ID（系统列）；只读字段，禁止写入，由 Base 生成
  id: text("id").primaryKey().generatedAlwaysAs(sql`null`),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  xuHao: text("序号"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanBiaoTi: text("资源标题"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  wangPanPingTai: text("网盘平台"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  ziYuanLeiXing: text("资源类型"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  fenXiangLianJie: text("分享链接"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  tiQuMa: text("提取码"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanZhanDi: text("来源站点"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanYeMian: text("来源页面"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  shouLuRiQi: text("收录日期"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  laiYuanBanKuai: text("来源版块"),
  // 字段类型：文本；默认按段拼接文字，rawTextValue(列) 读取富文本分段；字符串覆盖整格，fromRawValue(完整分段) 写回富文本
  faTieShiJian: text("发帖时间"),
});

// table aliases
export const scxbbfhmracyqwshrdkcoxywnjcDiZiShuJiTable = scxbbfhmracyqwshrdkcoxywnjcDiZiShuJi;
export const scxbbfhmracyqwshrdkcoxywnjcFenLeiZongLanTable = scxbbfhmracyqwshrdkcoxywnjcFenLeiZongLan;
export const scxbbfhmracyqwshrdkcoxywnjcITBianChengTable = scxbbfhmracyqwshrdkcoxywnjcITBianCheng;
export const scxbbfhmracyqwshrdkcoxywnjcJiLuPianBaiKeTable = scxbbfhmracyqwshrdkcoxywnjcJiLuPianBaiKe;
export const scxbbfhmracyqwshrdkcoxywnjcJianKangXinLiTable = scxbbfhmracyqwshrdkcoxywnjcJianKangXinLi;
export const scxbbfhmracyqwshrdkcoxywnjcKaoGongKaoBianTable = scxbbfhmracyqwshrdkcoxywnjcKaoGongKaoBian;
export const scxbbfhmracyqwshrdkcoxywnjcKaoShiKaoZhengTable = scxbbfhmracyqwshrdkcoxywnjcKaoShiKaoZheng;
export const scxbbfhmracyqwshrdkcoxywnjcKaoYanTable = scxbbfhmracyqwshrdkcoxywnjcKaoYan;
export const scxbbfhmracyqwshrdkcoxywnjcQiTaXueXiJiaoYuTable = scxbbfhmracyqwshrdkcoxywnjcQiTaXueXiJiaoYu;
export const scxbbfhmracyqwshrdkcoxywnjcShangYeCaiJingTable = scxbbfhmracyqwshrdkcoxywnjcShangYeCaiJing;
export const scxbbfhmracyqwshrdkcoxywnjcSheJiJianJiTable = scxbbfhmracyqwshrdkcoxywnjcSheJiJianJi;
export const scxbbfhmracyqwshrdkcoxywnjcWaiYuXueXiTable = scxbbfhmracyqwshrdkcoxywnjcWaiYuXueXi;
export const scxbbfhmracyqwshrdkcoxywnjcYiShuYinLaoTable = scxbbfhmracyqwshrdkcoxywnjcYiShuYinLao;
export const scxbbfhmracyqwshrdkcoxywnjcYouErQiMengTable = scxbbfhmracyqwshrdkcoxywnjcYouErQiMeng;
export const scxbbfhmracyqwshrdkcoxywnjcZhiYeJiNengTable = scxbbfhmracyqwshrdkcoxywnjcZhiYeJiNeng;
export const scxbbfhmracyqwshrdkcoxywnjcZhongXiaoXueTable = scxbbfhmracyqwshrdkcoxywnjcZhongXiaoXue;
export const scxbbfhmracyqwshrdkcoxywnjcZhuaQuJiLuTable = scxbbfhmracyqwshrdkcoxywnjcZhuaQuJiLu;

export * from './base-helper';
export type * from './type';
