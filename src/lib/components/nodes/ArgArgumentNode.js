import React, { memo } from 'react';
import PropTypes from 'prop-types';
import { Handle, Position } from '@xyflow/react';

/**
 * ArgArgumentNode — argumentation hyperedge node (optional label + undercut).
 * Empty (unlabeled) arguments render as a compact bar, matching React ArgNet.
 */
const ArgArgumentNode = memo(({ data, selected = false }) => {
    const label = (data.label || '').trim();
    const tags = data.tags || [];
    const empty = !label;
    const reference = data.hasReference ? (
        data.referenceUrl ? (
            <a className="df-arg-reference nodrag" href={data.referenceUrl} target="_blank" rel="noopener noreferrer"
                title="Open reference" aria-label="Open reference" onClick={(event) => event.stopPropagation()} />
        ) : <span className="df-arg-reference" role="img" aria-label="Reference has no URL" title="Reference has no URL" />
    ) : null;

    return (
        <div
            className={`df-arg-arg${empty ? ' df-arg-arg-empty' : ''}${selected ? ' selected' : ''}`}
            title={[label, data.notes].filter(Boolean).join('\n') || undefined}
        >
            <Handle type="target" id="in" position={Position.Left} className="df-arg-handle df-arg-handle-in" />
            <Handle
                type="target"
                id="undercut"
                position={Position.Top}
                className="df-arg-handle df-arg-undercut-handle"
            />
            {!empty ? <div className="df-arg-stmt-text">{reference}{label}</div> : reference}
            {!empty && tags.length > 0 ? (
                <div className="df-arg-tags">
                    {tags.map((t) => (
                        <span key={t} className="df-arg-tag">
                            #{t}
                        </span>
                    ))}
                </div>
            ) : null}
            <div className="df-arg-weight" style={{ backgroundColor: data.weightColor }} title={`Weight: ${data.weight ?? 0}`} />
            <Handle type="source" id="out" position={Position.Right} className="df-arg-handle df-arg-handle-out" />
        </div>
    );
});

ArgArgumentNode.displayName = 'ArgArgumentNode';

ArgArgumentNode.propTypes = {
    data: PropTypes.shape({
        label: PropTypes.string,
        notes: PropTypes.string,
        tags: PropTypes.arrayOf(PropTypes.string),
        referenceUrl: PropTypes.string,
        hasReference: PropTypes.bool,
        weight: PropTypes.number,
        weightColor: PropTypes.string,
    }).isRequired,
    selected: PropTypes.bool,
};

export default ArgArgumentNode;
