// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {ReactNode} from 'react';
import React, {memo} from 'react';
import {FormattedMessage, useIntl} from 'react-intl';

import {
    AppsIcon,
    ChevronRightIcon,
} from '@mattermost/compass-icons/components';

import * as Menu from 'components/menu';

type Props = {
    pluginItems: ReactNode[];
};

const PluginsSubmenu = (_props: Props) => {
    return <></>;
};

export default memo(PluginsSubmenu);
