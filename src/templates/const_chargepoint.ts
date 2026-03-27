/** ChargePoint Home Flex */

import type { template } from '../types';
import { TEMPLATE_EDITOR as edt } from '../const';

export const data: template = {
    config: {
        'domain': 'chargepoint',
        'name': 'ChargePoint',
        'domainbase': '_charger_state',
        'serviceid': edt.SERVICEID_DEVICE,
        'serviceid_data': { entity: null, attr: 'id' },
    },
    defaults: {
        show_leds: false,
    },
    details: {
        // NAME / LOCATION / STATUS
        name: { text: 'ChargePoint Home Flex' },
        status: {
            entity_id: 'sensor.' + edt.ENTITYPREFIX + '_charger_state',
        },
        substatus: {
            entity_id: 'sensor.' + edt.ENTITYPREFIX + '_charging_cable',
        },

        // INFO BAR
        info_left: [
            {
                entity_id: 'sensor.' + edt.ENTITYPREFIX + '_network',
                text: 'network',
            },
        ],
        info_right: [
            {
                entity_id: 'sensor.' + edt.ENTITYPREFIX + '_power_output',
                text: 'power_output',
                unit_show: true,
            },
            {
                entity_id: 'sensor.' + edt.ENTITYPREFIX + '_charging_cable',
                text: 'charging_cable',
            },
        ],

        collapsiblebuttons: {
            group1: { text: 'click_for_group1', icon: 'mdi:lightning-bolt' },
            group2: { text: 'click_for_group2', icon: 'mdi:tune' },
            group3: { text: 'click_for_group3', icon: 'mdi:calendar-clock' },
        },

        // GROUP 1 — Live Data (real-time charging metrics)
        group1: [
            {
                entity_id: 'sensor.' + edt.ENTITYPREFIX + '_power_output',
                text: 'power_output',
                unit_show: true,
            },
            {
                entity_id: 'sensor.' + edt.ENTITYPREFIX + '_charging_time',
                text: 'charging_time',
                unit_show: true,
            },
            {
                entity_id: 'sensor.' + edt.ENTITYPREFIX + '_miles_hour_added',
                text: 'miles_hour_added',
                unit_show: true,
            },
        ],

        // GROUP 2 — Settings
        group2: [
            {
                entity_id: 'select.' + edt.ENTITYPREFIX + '_charging_amperage_limit',
                text: 'charging_amperage_limit',
            },
            {
                entity_id: 'number.' + edt.ENTITYPREFIX + '_led_brightness',
                text: 'led_brightness',
            },
        ],

        // GROUP 3 — Schedule
        group3: [
            {
                entity_id: 'switch.' + edt.ENTITYPREFIX + '_charging_schedule',
                text: 'charging_schedule',
            },
            {
                entity_id: 'time.' + edt.ENTITYPREFIX + '_weekday_schedule_start',
                text: 'weekday_schedule_start',
            },
            {
                entity_id: 'time.' + edt.ENTITYPREFIX + '_weekday_schedule_end',
                text: 'weekday_schedule_end',
            },
            {
                entity_id: 'time.' + edt.ENTITYPREFIX + '_weekend_schedule_start',
                text: 'weekend_schedule_start',
            },
            {
                entity_id: 'time.' + edt.ENTITYPREFIX + '_weekend_schedule_end',
                text: 'weekend_schedule_end',
            },
        ],

        // STATS — shown above toolbar, changes per state
        stats: {
            default: [
                {
                    entity_id: 'sensor.' + edt.ENTITYPREFIX + '_energy_output',
                    text: 'energy_output',
                    unit_show: true,
                },
                {
                    entity_id: 'sensor.' + edt.ENTITYPREFIX + '_charging_cable',
                    text: 'charging_cable',
                },
            ],
            'Not Charging': [
                {
                    entity_id: 'sensor.' + edt.ENTITYPREFIX + '_charging_cable',
                    text: 'charging_cable',
                },
                {
                    entity_id: 'switch.' + edt.ENTITYPREFIX + '_charging_schedule',
                    text: 'charging_schedule',
                },
                {
                    entity_id: 'select.' + edt.ENTITYPREFIX + '_charging_amperage_limit',
                    text: 'charging_amperage_limit',
                },
            ],
            'In Use': [
                {
                    entity_id: 'sensor.' + edt.ENTITYPREFIX + '_power_output',
                    text: 'power_output',
                    unit_show: true,
                },
                {
                    entity_id: 'sensor.' + edt.ENTITYPREFIX + '_energy_output',
                    text: 'energy_output',
                    unit_show: true,
                },
                {
                    entity_id: 'sensor.' + edt.ENTITYPREFIX + '_charging_time',
                    text: 'charging_time',
                    unit_show: true,
                },
            ],
            'Fully Charged': [
                {
                    entity_id: 'sensor.' + edt.ENTITYPREFIX + '_energy_output',
                    text: 'energy_output',
                    unit_show: true,
                },
                {
                    entity_id: 'sensor.' + edt.ENTITYPREFIX + '_charge_cost',
                    text: 'charge_cost',
                    unit_show: true,
                },
                {
                    entity_id: 'sensor.' + edt.ENTITYPREFIX + '_miles_added',
                    text: 'miles_added',
                    unit_show: true,
                },
            ],
        },

        // TOOLBAR
        // Note: toolbar buttons use callService directly (not createServiceData),
        // so entity_id is passed in service_data using the legacy HA pattern.
        toolbar_left: {
            default: [],
            'Not Charging': [
                {
                    service: 'button.press',
                    service_data: { entity_id: 'button.' + edt.ENTITYPREFIX + '_start_charging' },
                    text: 'start',
                    icon: 'mdi:play',
                },
            ],
            'In Use': [
                {
                    service: 'button.press',
                    service_data: { entity_id: 'button.' + edt.ENTITYPREFIX + '_stop_charging' },
                    text: 'stop',
                    icon: 'mdi:stop',
                },
            ],
            'Fully Charged': [],
        },
        // toolbar_right — restart shown in all states (including 'In Use') by design,
        // matching Easee/Zaptec behavior. Pressing restart during charging will end the session.
        toolbar_right: {
            default: [
                {
                    service: 'button.press',
                    service_data: { entity_id: 'button.' + edt.ENTITYPREFIX + '_restart_charger' },
                    text: 'restart',
                    icon: 'mdi:restart',
                },
            ],
        },
    },
};
