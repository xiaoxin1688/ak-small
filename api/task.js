// +----------------------------------------------------------------------
// | CRMEB [ CRMEB赋能开发者，助力企业发展 ]
// +----------------------------------------------------------------------
// | Copyright (c) 2016~2021 https://www.crmeb.com All rights reserved.
// +----------------------------------------------------------------------
// | Licensed CRMEB并不是自由软件，未经许可不能去掉CRMEB相关版权
// +----------------------------------------------------------------------
// | Author: CRMEB Team <admin@crmeb.com>
// +----------------------------------------------------------------------

import request from "@/utils/request.js";

/**
 * 获取任务列表
 *
 */
export function getTaskListApi() {
	return request.get('user/task_list');
}

/**
 * 领取任务
 * @param {Object} data
 */
export function getTaskApi(data) {
	return request.post('user/get_task', data);
}
/**
 * 做任务
 * @param {Object} data
 */
export function doTaskApi(data) {
	return request.post('user/mission_task', data);
}

/**
 * 获取用户已完成任务列表
 *
 */
export function getMissionTaskListApi(data) {
	return request.get('user/mission_task_list',data);
}
