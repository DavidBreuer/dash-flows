import React, { memo } from 'react';
import PropTypes from 'prop-types';
import { Handle, Position } from '@xyflow/react';

/**
 * ArgStatementNode — argumentation statement with per-qualifier facet handles.
 * Structured like the React ArgNet StatementNode (text, qualifier rows, tags).
 */
const ArgStatementNode = memo(({ data, selected = false }) => {
    const text = (data.text || '').trim() || '(empty)';
    const qualifiers = data.qualifiers || [];
    const tags = data.tags || [];
    const reference = data.hasReference ? (
        data.referenceUrl ? (
            <a className="df-arg-reference nodrag" href={data.referenceUrl} target="_blank" rel="noopener noreferrer"
                title="Open reference" aria-label="Open reference" onClick={(event) => event.stopPropagation()} />
        ) : <span className="df-arg-reference" role="img" aria-label="Reference has no URL" title="Reference has no URL" />
    ) : null;

    return (
        <div className={`df-arg-stmt${selected ? ' selected' : ''}`}>
            <Handle
                type="target"
                id="in"
                position={Position.Left}
                className="df-arg-handle df-arg-handle-in"
            />
            <div className="df-arg-stmt-text">{reference}{text}</div>
            {qualifiers.length > 0 ? (
                <div className="df-arg-quals">
                    {qualifiers.map((q, i) => {
                        const key = q.key || `q${i}`;
                        return (
                            <div key={key} className="df-arg-qual">
                                <Handle
                                    type="target"
                                    id={`f:${key}`}
                                    position={Position.Left}
                                    className="df-arg-handle df-arg-facet-handle"
                                />
                                <span className="df-arg-qk">{key}</span>
                                <span className="df-arg-qv">{q.value || ''}</span>
                                <Handle
                                    type="source"
                                    id={`f:${key}`}
                                    position={Position.Right}
                                    className="df-arg-handle df-arg-facet-source-handle"
                                />
                            </div>
                        );
                    })}
                </div>
            ) : null}
            {tags.length > 0 ? (
                <div className="df-arg-tags">
                    {tags.map((t) => (
                        <span key={t} className="df-arg-tag">
                            #{t}
                        </span>
                    ))}
                </div>
            ) : null}
            <div className="df-arg-weight" style={{ backgroundColor: data.weightColor }} title={`Weight: ${data.weight ?? 0}`} />
            <Handle
                type="source"
                id="out"
                position={Position.Right}
                className="df-arg-handle df-arg-handle-out"
            />
        </div>
    );
});

ArgStatementNode.displayName = 'ArgStatementNode';

ArgStatementNode.propTypes = {
    data: PropTypes.shape({
        text: PropTypes.string,
        qualifiers: PropTypes.arrayOf(
            PropTypes.shape({
                key: PropTypes.string,
                value: PropTypes.string,
            })
        ),
        tags: PropTypes.arrayOf(PropTypes.string),
        referenceUrl: PropTypes.string,
        hasReference: PropTypes.bool,
        weight: PropTypes.number,
        weightColor: PropTypes.string,
    }).isRequired,
    selected: PropTypes.bool,
};

export default ArgStatementNode;
