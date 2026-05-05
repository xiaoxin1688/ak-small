import request from "@/utils/request.js";

/**
 * 基金列表
 *
 */
export function depositList(data) {
	return request.get('deposit/list', data);
}

/**
 * 基金明细
 *
 */
export function depositDetail(id) {
	return request.get(`deposit/detail/${id}`);
}

/**
 * 基金列表
 *
 */
export function depositUserList(data) {
	return request.get('deposit/user/list', data);
}
/**
 * 基金购买
 *
 */
export function depositCreate(data) {
	return request.post('deposit/create', data);
}
/**
 * 基金追加
 *
 */
export function depositAppend(data) {
	return request.post('deposit/append', data);
}
/**
 * 基金结算
 *
 */
export function depositSettlement(data) {
	return request.post('deposit/settlement', data);
}
/**
 * 基金利息列表
 *
 */
export function interestList(id,data) {
	return request.get(`deposit/interest/list/${id}`, data);
}

/**
 * 基金历史记录
 *
 */
export function recordList(id,data) {
	return request.get(`deposit/record/list/${id}`, data);
}

/**
 * 昨日利息
 *
 */
export function depositInterest(data) {
	return request.get('deposit/interest', data);
}

/**
 * 基金提现
 *
 */
export function fundCash(data) {
	return request.post('deposit/cash', data);
}
